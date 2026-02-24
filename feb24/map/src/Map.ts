// import {User} from './user';
// import {Company} from './company';

interface Mappable{
    location: {
        lat: number;
        lng: number;
    }
}

export class Map{
    private googleMap: google.maps.Map;
    constructor(devId:string){
        this.googleMap=new google.maps.Map(document.getElementById(devId) as HTMLElement, {
            center: {lat: 0, lng: 0},
            zoom: 2
        })
    }

    ///////bad approach
    // addUserMarker (user:User):void{
    //     new google.maps.Marker({
    //         map:this.googleMap,
    //         position:{
    //             lat: user.location.lat,
    //             lng: user.location.lng
    //         }
    //     });
    // }
    // addCompanyMarker(company:Company):void{
    //     new google.maps.Marker({
    //         map:this.googleMap,
    //         position:{
    //             lat: company.address.lat,
    //             lng: company.address.lng
    //         }
    //     });
    // }

    ///////semi-bad approach
    // addMarker (mappable:User|Company):void{
    //         new google.maps.Marker({
    //             map:this.googleMap,
    //             position:{
    //                 lat: mappable.location.lat,
    //                 lng: mappable.location.lng
    //             }
    //         });
    //     }

    /////////good approach
    addMarker (mappable:Mappable):void{
        new google.maps.Marker({
            map:this.googleMap,
            position:{
                lat: mappable.location.lat,
                lng: mappable.location.lng
            }
        });
    }

}