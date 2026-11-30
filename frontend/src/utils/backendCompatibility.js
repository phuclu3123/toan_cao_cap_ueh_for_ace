const updateRequired = message => Object.assign(new Error(message), { code: 'BACKEND_UPDATE_REQUIRED' });

export const supportsFreeCourseOffering = offer => ['PAID', 'FREE'].includes(offer?.accessMode);

export function prepareOfferingUpdate(offer, form) {
  const free = form.accessMode === 'FREE';
  if (free && !supportsFreeCourseOffering(offer)) {
    throw updateRequired('Backend đang chạy bản chưa hỗ trợ khóa học miễn phí. Cập nhật backend rồi bấm Làm mới trước khi lưu.');
  }
  return {
    amount: free ? 0 : Number(form.amount),
    compareAtAmount: free ? 0 : Number(form.compareAtAmount),
    accessMode: form.accessMode,
    status: form.status,
    version: offer.version
  };
}

export function verifyOfferingUpdate(result, input) {
  if (input.accessMode === 'FREE' && (result?.data?.accessMode !== 'FREE'
    || result.data.amount !== 0 || result.data.status !== input.status
    || !Number.isInteger(result.data.version) || result.data.version <= input.version)) {
    throw updateRequired('Máy chủ chưa xác nhận lưu hình thức miễn phí. Hãy làm mới cấu hình và kiểm tra phiên bản backend trước khi thử lại.');
  }
  return result;
}

export function notificationAdminError(error) {
  if (error?.status === 404 && error.code === 'API_NOT_FOUND') {
    return updateRequired('Backend đang chạy bản chưa hỗ trợ quản trị thông báo và email. Cập nhật backend trên Render rồi bấm Làm mới.');
  }
  return error;
}
