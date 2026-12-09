
// 3. Multiple Inheritance using Interfaces

interface PaymentModel {
    paymentProcess(): void;
}

interface StatusModel {
    postStatus(): void;
}

interface VoiceCallModel {
    calling(): void;
    receiving(): void;
}

interface LocationShareModel {
    liveLocationShare(x: number, y: number): number[];
    currentLocationShare(x: number, y: number): number[];
}


// Implementing multiple interfaces
class StartApplication implements
    PaymentModel,
    StatusModel,
    VoiceCallModel,
    LocationShareModel {

    paymentProcess(): void {
        console.log("Payment process logic is present here to send and receive payments.");
    }

    postStatus(): void {
        console.log("User posts videos, audio, and text as status.");
    }

    calling(): void {
        console.log("User is calling...");
    }

    receiving(): void {
        console.log("User is receiving calls...");
    }

    liveLocationShare(x: number, y: number): number[] {
        return [x, y];
    }

    currentLocationShare(x: number, y: number): number[] {
        return [x, y];
    }

    run(): void {

        this.paymentProcess();

        this.postStatus();

        this.calling();

        this.receiving();

        let currentLocation = this.currentLocationShare(1234.23, 5123.23);

        console.log("Current Location:", currentLocation);

        let liveLocation = this.liveLocationShare(1234.23, 5123.23);

        console.log("Live Location:", liveLocation);
    }
}


// Creating object
let m1 = new StartApplication();

// Calling run method
m1.run();
