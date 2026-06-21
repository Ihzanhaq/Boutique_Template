import Button from '../components/Button.jsx'

export default function NotFound() {
  return (
    <section className="container-px flex min-h-[70vh] flex-col items-center justify-center pt-28 text-center">
      <p className="text-[0.7rem] uppercase tracking-[0.3em] text-muted">Error 404</p>
      <h1 className="mt-4 font-display text-6xl font-semibold text-content sm:text-8xl">
        Lost the thread.
      </h1>
      <p className="mt-5 max-w-md text-muted">
        The page you are looking for has wandered off the rack. Let&apos;s get you back to something
        beautiful.
      </p>
      <Button to="/shop" className="mt-8">
        Return to the shop
      </Button>
    </section>
  )
}
