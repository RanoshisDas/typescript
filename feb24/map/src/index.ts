import {User} from './user';
import {Company} from './company';
import { Map} from "./Map";

const user = new User();
console.log(user);
const company = new Company();
console.log(company);

const map=new Map("map");
// map.addUserMarker(user);
// map.addCompanyMarker(company);
map.addMarker(user);
map.addMarker(company);
