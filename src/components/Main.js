import Homepage from "./Homepage";
import BookingPage from "./BookingPage";

function Main({availableTimes}){
    return (
        <main>
            <Homepage />
            <BookingPage vaailableTimes = {availableTimes}/>
            <section className="hero">
                <div className="hero-image">
                    <img
                    src="././public/images/restauranfood.jpg"
                    alt="restaurant"
                    />
                </div>
            </section>
            <section>
                <h2>Specials</h2>
                <div className="card-container">
                    <article className="card">
                        <h3>Greek Salad</h3>
                        <p>
                            Fresh tomatoes, cucumbers,
                            olivers and feta cheese.
                        </p>
                    </article>
                <article className="card">
                    <h3> Bruschetta</h3>
                    <p>
                        Grilled bread topped with fresh
                        tomatoes and basil.
                    </p>
                </article>
                <article className = "card">
                    <p>
                        Homemade lemon cake with
                        a refreshing citrus taste.
                    </p>
                </article>
                </div>
            </section>
            <section>
                <h2>Testimonials</h2>
            </section>
            <section>
                <h2>About</h2>
            </section>            
        </main>
    );
}

export default Main;