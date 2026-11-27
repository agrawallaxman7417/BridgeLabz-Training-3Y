// Q8 – Movie Ticket Booking System and Prototype Chain

class MovieTicket {
    constructor(movieName, seatNo, price) {
        this.movieName = movieName;
        this.seatNo = seatNo;
        this.price = price;
    }
}

// Add a method to the parent class prototype.
MovieTicket.prototype.printTicket = function () {
    console.log("------ MOVIE TICKET ------");
    console.log("Movie:", this.movieName);
    console.log("Seat:", this.seatNo);
    console.log("Ticket price: Rs.", this.price);
};

class OnlineTicket extends MovieTicket {
    constructor(movieName, seatNo, price, convenienceFee) {
        super(movieName, seatNo, price);
        this.convenienceFee = convenienceFee;
    }

    getTotalAmount() {
        return this.price + this.convenienceFee;
    }
}

const ticketOne = new OnlineTicket("Interstellar", "A10", 250, 30);
const ticketTwo = new OnlineTicket("Inception", "B12", 200, 25);

// OnlineTicket objects can use printTicket() through the prototype chain.
ticketOne.printTicket();
console.log("Convenience fee: Rs.", ticketOne.convenienceFee);
console.log("Total amount: Rs.", ticketOne.getTotalAmount());

console.log();

ticketTwo.printTicket();
console.log("Convenience fee: Rs.", ticketTwo.convenienceFee);
console.log("Total amount: Rs.", ticketTwo.getTotalAmount());

console.log(
    "Prototype chain works:",
    Object.getPrototypeOf(OnlineTicket.prototype) === MovieTicket.prototype
);
