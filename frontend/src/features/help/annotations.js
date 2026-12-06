import measuredRegions from './annotations.json';

// The source PNG is the coordinate system. Scale each axis independently into
// the figure viewBox so image resizing and the zoom dialog use the same bounds.
export function withGuideAnnotations(id,shot) {
  const region=measuredRegions[id];
  if(!region||region.src!==shot.src)return shot;
  const scaleX=shot.width/region.pixelWidth,scaleY=shot.height/region.pixelHeight;
  return {...shot,sourceRevision:region.sourceRevision,targets:region.targets.map(target=>({...target,
    x:target.x*scaleX,y:target.y*scaleY,
    width:target.width*scaleX,height:target.height*scaleY,
    ...(target.pointer?{pointer:{x:target.pointer.x*scaleX,y:target.pointer.y*scaleY}}:{}),
    ...(target.marker?{marker:{x:target.marker.x*scaleX,y:target.marker.y*scaleY}}:{}),
  }))};
}
