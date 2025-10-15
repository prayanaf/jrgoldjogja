export const Testimonial = () => {
  return (
    <section
      id={`testimoni`}
      aria-labelledby="testimoni-title"
      className="py-16 md:py-20"
    >
      <div className="mx-auto max-w-6xl px-4">
        <h2
          id={`testimoni-title`}
          className="text-center text-2xl md:text-3xl font-semibold"
        >
          Apa pendapat Pelanggan kami?
        </h2>

        <div className="mt-8 grid gap-5 md:grid-cols-3">{/* "" */}</div>
      </div>
    </section>
  );
};
