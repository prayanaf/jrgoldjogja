import { ibmPlex } from "@/app/layout";

export const Contact = () => {
  return (
    <section
      id={`contact`}
      aria-labelledby="contact-title"
      className="mt-16 md:mt-20"
    >
      <div className="mx-auto max-w-6xl px-4">
        <h2
          id={`contact-title`}
          className="text-center text-2xl md:text-3xl font-semibold"
        >
          Ingin jual beli
          <span className={`text-accent ${ibmPlex.className}`}> emas?</span>
        </h2>

        <div className="mt-8 md:flex md:items-start md:gap-8">
          <div className="md:w-2/3 space-y-2">
            <h3 className="text-xl text-center font-semibold">
              Datang ke{" "}
              <span className={`text-accent ${ibmPlex.className}`}>
                {process.env.NEXT_PUBLIC_SITE_NAME}
              </span>
            </h3>
            <div className="overflow-hidden rounded-xl border border-gray-200 dark:border-gray-800">
              <div className="relative w-full" style={{ paddingTop: "56.25%" }}>
                <iframe
                  title="JR Gold"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3953.01697920787!2d110.35355681241006!3d-7.788023977256651!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a59b467a4446d%3A0xcd2cee699c1b02dc!2sJual%20Beli%20Emas%20Jogja%20Tanpa%20Surat%20%22JR%20Gold%22!5e0!3m2!1sen!2sid!4v1760432454121!5m2!1sen!2sid"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 h-full w-full border-0"
                  allowFullScreen
                />
              </div>
            </div>
          </div>

          <div className="relative my-6 md:hidden" aria-hidden>
            <div className="h-px w-full bg-gray-200 dark:bg-gray-800" />
            <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-3 text-xs font-medium text-gray-500 dark:bg-gray-950">
              atau
            </span>
          </div>

          <div
            className="relative hidden self-stretch md:block md:mx-2"
            aria-hidden
          >
            <div className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-gray-200 dark:bg-gray-800" />
            <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-3 text-xs font-medium text-gray-500 dark:bg-gray-950">
              atau
            </span>
          </div>

          <div className="md:w-1/3 space-y-2">
            <h3 className="text-lg font-semibold text-center">Kontak Kami</h3>
            <div className="h-full rounded-xl border border-gray-200 p-5 dark:border-gray-800">
              <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                Silakan hubungi kami melalui salah satu kanal di bawah ini.
              </p>

              <ul className="mt-4 space-y-4">
                <li>
                  <a
                    href="https://wa.me/6285212268510"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block rounded-lg border border-gray-200 p-4 transition hover:border-gray-300 dark:border-gray-800 dark:hover:border-gray-700"
                  >
                    <p className="text-sm font-medium">WhatsApp</p>
                    <p className="text-sm text-gray-600 group-hover:underline dark:text-gray-400">
                      +62 852-1226-8510
                    </p>
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:jualbelieemasjogja28@gmail.com"
                    className="group block rounded-lg border border-gray-200 p-4 transition hover:border-gray-300 dark:border-gray-800 dark:hover:border-gray-700"
                  >
                    <p className="text-sm font-medium">Email</p>
                    <p className="text-sm text-gray-600 group-hover:underline dark:text-gray-400">
                      jualbelieemasjogja28@gmail.com
                    </p>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
