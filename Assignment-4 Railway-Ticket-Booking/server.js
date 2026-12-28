
const express = require("express");
const { graphqlHTTP } = require("express-graphql");
const {
    GraphQLSchema,
    GraphQLObjectType,
    GraphQLString,
    GraphQLInt,
    GraphQLID,
    GraphQLList,
    GraphQLNonNull,
    GraphQLEnumType,
    GraphQLInputObjectType,
    GraphQLError
} = require("graphql");

const app = express();

// Sample Train Data
const trains = [
    {
        id: "1",
        trainNumber: "12561",
        name: "Swarna Jayanti Express",
        source: "Delhi",
        destination: "Mumbai",
        availableSeats: 5
    },
    {
        id: "2",
        trainNumber: "12562",
        name: "Gorakhdham Express",
        source: "Delhi",
        destination: "Gorakhpur",
        availableSeats: 3
    },
    {
        id: "3",
        trainNumber: "12563",
        name: "Rajdhani Express",
        source: "Delhi",
        destination: "Patna",
        availableSeats: 0
    }
];

// Sample Passenger Data
const passengers = [
    { id: "101", name: "Mithilesh", age: 19 },
    { id: "102", name: "Rahul", age: 21 }
];

// Booking Data
const bookings = [];

// Seat Class Enum
const SeatClassEnum = new GraphQLEnumType({
    name: "SeatClass",
    values: {
        SLEEPER: { value: "SLEEPER" },
        AC_3: { value: "AC_3" },
        AC_2: { value: "AC_2" }
    }
});

// Train Type
const TrainType = new GraphQLObjectType({
    name: "Train",
    fields: () => ({
        id: { type: GraphQLID },
        trainNumber: { type: GraphQLString },
        name: { type: GraphQLString },
        source: { type: GraphQLString },
        destination: { type: GraphQLString },
        availableSeats: { type: GraphQLInt }
    })
});

// Passenger Type
const PassengerType = new GraphQLObjectType({
    name: "Passenger",
    fields: () => ({
        id: { type: GraphQLID },
        name: { type: GraphQLString },
        age: { type: GraphQLInt },
        bookings: {
            type: new GraphQLList(BookingType),
            resolve(parent) {
                return bookings.filter(
                    booking => booking.passengerId === parent.id
                );
            }
        }
    })
});

// Booking Type
const BookingType = new GraphQLObjectType({
    name: "Booking",
    fields: () => ({
        pnr: { type: GraphQLString },

        train: {
            type: TrainType,
            resolve(parent) {
                return trains.find(
                    train => train.id === parent.trainId
                );
            }
        },

        passenger: {
            type: PassengerType,
            resolve(parent) {
                return passengers.find(
                    passenger => passenger.id === parent.passengerId
                );
            }
        },

        seatClass: { type: SeatClassEnum },
        status: { type: GraphQLString }
    })
});

// Booking Input Type
const BookingInput = new GraphQLInputObjectType({
    name: "BookingInput",
    fields: {
        trainId: { type: new GraphQLNonNull(GraphQLID) },
        passengerId: { type: new GraphQLNonNull(GraphQLID) },
        seatClass: { type: new GraphQLNonNull(SeatClassEnum) }
    }
});

// Queries
const RootQuery = new GraphQLObjectType({
    name: "Query",
    fields: {
        searchTrains: {
            type: new GraphQLList(TrainType),
            args: {
                source: { type: new GraphQLNonNull(GraphQLString) },
                destination: { type: new GraphQLNonNull(GraphQLString) }
            },
            resolve(parent, args) {
                return trains.filter(train =>
                    train.source.toLowerCase() === args.source.toLowerCase() &&
                    train.destination.toLowerCase() === args.destination.toLowerCase() &&
                    train.availableSeats > 0
                );
            }
        },

        bookingByPNR: {
            type: BookingType,
            args: {
                pnr: { type: new GraphQLNonNull(GraphQLString) }
            },
            resolve(parent, args) {
                return bookings.find(
                    booking => booking.pnr === args.pnr
                );
            }
        }
    }
});

// Mutations
const RootMutation = new GraphQLObjectType({
    name: "Mutation",
    fields: {
        bookTicket: {
            type: BookingType,
            args: {
                input: { type: new GraphQLNonNull(BookingInput) }
            },
            resolve(parent, args) {
                const { trainId, passengerId, seatClass } = args.input;

                const train = trains.find(t => t.id === trainId);
                const passenger = passengers.find(p => p.id === passengerId);

                if (!train) {
                    throw new GraphQLError("Train not found!");
                }

                if (!passenger) {
                    throw new GraphQLError("Passenger not found!");
                }

                if (train.availableSeats <= 0) {
                    throw new GraphQLError("No seats available!");
                }

                // Deduct available seat
                train.availableSeats--;

                const newBooking = {
                    pnr: "PNR" + Date.now(),
                    trainId,
                    passengerId,
                    seatClass,
                    status: "CONFIRMED"
                };

                bookings.push(newBooking);

                return newBooking;
            }
        },

        cancelTicket: {
            type: BookingType,
            args: {
                pnr: { type: new GraphQLNonNull(GraphQLString) }
            },
            resolve(parent, args) {
                const booking = bookings.find(
                    b => b.pnr === args.pnr
                );

                if (!booking) {
                    throw new GraphQLError("Booking not found!");
                }

                if (booking.status === "CANCELLED") {
                    throw new GraphQLError("Ticket already cancelled!");
                }

                // Restore available seat
                const train = trains.find(
                    t => t.id === booking.trainId
                );

                train.availableSeats++;

                booking.status = "CANCELLED";

                return booking;
            }
        }
    }
});

// GraphQL Schema
const schema = new GraphQLSchema({
    query: RootQuery,
    mutation: RootMutation
});

// Express Server
app.use(
    "/graphql",
    graphqlHTTP({
        schema: schema,
        graphiql: true
    })
);

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000/graphql");
});
