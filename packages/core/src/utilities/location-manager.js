/** Explicit browser geolocation service. Not suitable for security authorization. */
export default class LocationManager {
  static instance = null;
  static getInstance() { return this.instance ??= new LocationManager(); }
  constructor() { if (LocationManager.instance) return LocationManager.instance; LocationManager.instance=this; this.location=null; this.pending=null; this.requestId=0; }
  start({enableHighAccuracy=true,timeout=20000,maximumAge=0}={}) {
    if(this.location)return Promise.resolve(this.location);
    if(this.pending)return this.pending;
    if(typeof navigator==="undefined"||!navigator.geolocation)return Promise.reject(this.createError("unsupported","Location is not supported by this browser."));
    const id=++this.requestId;
    this.pending=new Promise((resolve,reject)=>navigator.geolocation.getCurrentPosition(position=>{
      if(id!==this.requestId)return reject(this.createError("request_cancelled","Location request was cancelled."));
      const c=position.coords; this.location={latitude:c.latitude,longitude:c.longitude,accuracy:c.accuracy,altitude:c.altitude,altitudeAccuracy:c.altitudeAccuracy,heading:c.heading,speed:c.speed,timestamp:position.timestamp}; resolve(this.location);
    },error=>{if(id!==this.requestId)return reject(this.createError("request_cancelled","Location request was cancelled."));reject(this.normalizeError(error));},{enableHighAccuracy,timeout,maximumAge}));
    return this.pending.finally(()=>{if(id===this.requestId)this.pending=null;});
  }
  requestLocation(options={}){return this.start(options);}
  getLocation(){return this.location;}
  hasLocation(){return this.location!==null;}
  getAccuracy(){return this.location?.accuracy??null;}
  isAccurate(maxAccuracy=100){return Number.isFinite(this.location?.accuracy)&&Number.isFinite(maxAccuracy)&&maxAccuracy>=0&&this.location.accuracy<=maxAccuracy;}
  clear(){this.requestId++;this.location=null;this.pending=null;}
  createError(code,message){const e=new Error(message);e.code=code;return e;}
  normalizeError(error){const map={1:["permission_denied","Location permission was denied."],2:["position_unavailable","Current location is unavailable."],3:["timeout","Location request timed out."]};const [code,message]=map[error?.code]??["unknown","Unable to determine your location."];return this.createError(code,message);}
}
