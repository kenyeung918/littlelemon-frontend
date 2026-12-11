function Homepage(){
    return (
        <>
            <section className="hero">
                <h1>Little Lemon</h1>
                <h2>Chicago</h2>

                <p>
                    We are a family owned Mediterranean
                    restaurant, focused on traditional recipes
                    serverd with a modern twist.
                </p>
                <div className="hero-image">
                    <img src="/images/restauranfood.jpg" alt="restaurant" />
                </div>
                <a href="#booking">
                    <button>
                        Reserve a Table
                    </button>
                </a>
            </section>
            <section>
                <h2>This weeks specials</h2>
                <div className="card-container">
                    <article className="card">
                        <h3>Greek Salad</h3>
                        <p>
                            Fresh tomatoes, cucumbers,
                            olives and feta cheese.
                        </p>
                        <div className="card-image">
                            <img
                            src="/images/greeksalad.jpg"
                            alt="Greek Salad"
                            />
                         </div>   
                </article>
                <article className="card">
                    <h3> Bruschetta</h3>
                    <p>
                        Grilled bread topped with fresh
                        tomatoes and basil.
                    </p>
                        <div className="card-image">
                            <img
                            src="/images/Bruschetta.jpg"
                            alt="Bruschetta"
                            />
                         </div>                       
                </article>
                <article className = "card">
                    <h3> Lemon Dessert</h3>
                    <p>
                        Homemade lemon cake with
                        a refreshing citrus taste.
                    </p>       
                        <div className="card-image">
                            <img
                            src="/images/lemondessert.jpg"
                            alt="Lemon Dessert"
                            />
                         </div>                                
                </article>
                </div>
            </section>
            <section>
                <h2>Testimonials</h2>
            </section>
            <section className="about">
            <h2>About Little Lemon</h2>

            <p>
                Little Lemon is a family-owned Mediterranean
                restaurant focused on traditional recipes served
                with a modern twist.
            </p>
            </section>              
        </>
    );
}

export default Homepage;