import test from 'node:test';
import assert from 'node:assert/strict';
import { createHmac } from 'node:crypto';
import mongoose from 'mongoose';
import User from '../src/modules/identity/persistence/User.js';
import { verifyResetOtp } from '../src/modules/identity/http/authController.js';

test('OTP verification checks the real hash and attempt cap without changing password or issuing a session', async () => {
  const previous = { ready: mongoose.connection.readyState, secret: process.env.OTP_SECRET,
    find: User.findOne, update: User.updateOne, findUpdate: User.findOneAndUpdate };
  process.env.OTP_SECRET = 'isolated-test-otp-secret-not-used-outside-tests';
  const email = 'otp-review@example.invalid', code = '123456';
  const digest = createHmac('sha256', process.env.OTP_SECRET).update(`${email}\0${code}`).digest('hex');
  const user = { _id: 'fixture', otpHash: digest, otpAttempts: 0, otpExpiresAt: new Date(Date.now()+60000), password: 'unchanged-password', sessionVersion: 7 };
  let mutations = 0;
  User.findOne = () => ({ select() { return this; }, then(resolve,reject) { return Promise.resolve(user).then(resolve,reject); } });
  User.findOneAndUpdate = async (filter,update) => {
    mutations++; assert.deepEqual(update, { $inc: { otpAttempts: 1 } });
    assert.equal(filter.otpHash,digest); user.otpAttempts++; return {...user};
  };
  User.updateOne = async (_filter,update) => {
    mutations++; assert.deepEqual(Object.keys(update.$unset).sort(),['otpCode','otpExpiresAt','otpHash']);
    user.otpHash = undefined; user.otpExpiresAt = undefined; user.otpAttempts = 0;
  };
  const verify = async otpCode => {
    const response = { statusCode: 200, status(value) { this.statusCode=value; return this; }, json(value) { this.body=value; return this; }, cookie() { assert.fail('verification must not issue a session'); } };
    await verifyResetOtp({ body: { email,otpCode } },response);return response;
  };
  try {
    mongoose.connection.readyState = 1;
    for(let i=0;i<2;i++) { const response=await verify(code); assert.equal(response.statusCode,200); assert.deepEqual(response.body,{success:true}); }
    assert.equal(mutations,0);assert.equal(user.otpHash,digest);
    for(let i=0;i<5;i++) { const response=await verify('654321');assert.equal(response.statusCode,400);assert.equal(response.body.code,'INVALID_OR_EXPIRED_OTP'); }
    assert.equal(user.otpHash,undefined);assert.equal(mutations,6);
    assert.equal((await verify(code)).statusCode,400);
    assert.equal(user.password,'unchanged-password');assert.equal(user.sessionVersion,7);
    user.otpHash=digest;user.otpExpiresAt=new Date(Date.now()-1000);
    assert.equal((await verify(code)).statusCode,400);assert.equal(user.otpHash,undefined);
    assert.equal((await verify('123')).body.code,'INVALID_RESET_REQUEST');
  } finally {
    mongoose.connection.readyState=previous.ready;User.findOne=previous.find;User.updateOne=previous.update;User.findOneAndUpdate=previous.findUpdate;
    if(previous.secret===undefined)delete process.env.OTP_SECRET;else process.env.OTP_SECRET=previous.secret;
  }
});
