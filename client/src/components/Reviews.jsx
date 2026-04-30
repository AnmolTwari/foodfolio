function Reviews() {
  const reviews = [
    "Very good atmosphere great food and service.",
    "Owner and staff behaviour is very polite.",
    "Very yummy and delicious taste."
  ]

  return (
    <section className="py-16 bg-yellow-100">
      <h2 className="text-4xl text-center font-bold mb-10">
        Customer Reviews
      </h2>

      <div className="grid md:grid-cols-3 gap-8 px-8">
        {reviews.map((review, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-lg shadow-md"
          >
            <p>{review}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Reviews