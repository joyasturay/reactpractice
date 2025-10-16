import {atom, selector} from "recoil"
export const notificationAtom=atom({
    key:"notificationAtom",
    default:0
})
export const notificationSelector=selector({
    key:"notificationSelector",
    get:({get})=>{
        const notification=get(notificationAtom)
        return notification;
    }
})