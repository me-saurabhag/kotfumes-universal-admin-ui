import BasePage from "./base-page.js";
import LocationManager from "../utilities/location-manager.js";
/** Optional BasePage extension for pages that explicitly require geolocation. */
export default class LocationAwarePage extends BasePage {
  constructor(options={}){super(options);this.locationManager=options.locationManager??LocationManager.getInstance();this.currentLocation=null;this.locationPromise=null;this.locationRequestPromise=null;this.lastLocationError=null;}
  async requestLocation(options={}){if(this.locationRequestPromise)return this.locationRequestPromise;this.locationManager.clear();this.currentLocation=null;this.lastLocationError=null;this.locationRequestPromise=this.locationManager.requestLocation({enableHighAccuracy:true,timeout:20000,maximumAge:0,...options}).then(location=>(this.currentLocation=location)).catch(error=>{this.lastLocationError=error;this.currentLocation=null;return null;}).finally(()=>{this.locationRequestPromise=null;});return this.locationRequestPromise;}
  async requireLocation({onError=null,...options}={}){const location=await this.requestLocation(options);if(!location&&typeof onError==="function")onError(this.lastLocationError);return location;}
  getLocation(){return this.currentLocation;} hasLocation(){return this.currentLocation!==null;} getLocationAccuracy(){return this.currentLocation?.accuracy??null;} isLocationAccurate(maxAccuracy=100){return this.locationManager.isAccurate(maxAccuracy);}
  clearLocation(){this.locationManager.clear();this.currentLocation=null;this.locationPromise=null;this.lastLocationError=null;}
}
