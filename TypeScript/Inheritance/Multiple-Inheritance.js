"use strict";
class StartApplication {
    paymentProcess() {
        console.log("Payment process logic present here to send and recieve payments");
    }
    postStatus() {
        console.log("User post videos,audios,text as here status..");
    }
    calling() {
        console.log("User calling...");
    }
    receiving() {
        console.log("User recieving calls...");
    }
    liveLocationShare(x, y) {
        return [x, y];
    }
    currentLocationShare(x, y) {
        return [x, y];
    }
    run() {
        this.paymentProcess();
        this.postStatus();
        this.calling();
        this.receiving();
        let currentLocation = this.currentLocationShare(1234.23, 5123.23);
        console.log("current location:", currentLocation);
        let liveLocation = this.liveLocationShare(1234.23, 5123.23);
        console.log("live location:", liveLocation);
    }
}
let m1 = new StartApplication();
m1.run();
