
interface Transaction {
    totalPrice?: number;

    UPI(totalPrice: number): void | boolean;
    netBanking(totalPrice: number): void | boolean;
    cardPayment(totalPrice: number): void | boolean;
}
abstract class UPIPaymentProcess implements Transaction {

    UPI(totalPrice: number): boolean {
        console.log(totalPrice, "Payment process using UPI");
        if (totalPrice > 0) {
            console.log("UPI Payment Successful");
            return true;
        }
        console.log("Invalid Payment Amount");
        return false;
    }
    abstract netBanking(totalPrice: number): void | boolean;
    abstract cardPayment(totalPrice: number): void | boolean;
}
abstract class NetBankingPaymentProcess extends UPIPaymentProcess {
    netBanking(totalPrice: number): boolean {
        console.log(totalPrice, "Payment process using NetBanking");

        if (totalPrice > 0) {
            console.log("NetBanking Payment Successful");
            return true;
        }

        console.log("Invalid Payment Amount");
        return false;
    }

    abstract cardPayment(totalPrice: number): void | boolean;
}

class CardPaymentProcess extends NetBankingPaymentProcess {

    cardPayment(totalPrice: number): boolean {

        console.log(totalPrice, "Payment process using Card");

        if (totalPrice > 0) {
            console.log("Card Payment Successful");
            return true;
        }

        console.log("Invalid Payment Amount");
        return false;
    }
}

class PaymentProcess extends CardPaymentProcess {

}
let p1 = new PaymentProcess();
p1.UPI(8000);
p1.netBanking(9000);
p1.cardPayment(6000);
