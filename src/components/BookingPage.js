import BookingForm from "./BookingForm";

function BookingPage(availableTimes){
    return(
        <main>
            <h1> Reserve a Table</h1>
            <BookingForm 
                availableTimes={availableTimes}
            />
            
        </main>
    );
}

export default BookingPage;
