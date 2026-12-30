import {
  Link,
  useRouter,
  type ErrorComponentProps,
} from '@tanstack/react-router'
import { Button } from '@/components/ui/button'

export function NotFoundPage() {
  return (
    <div className="grid min-h-[70svh] place-items-center px-6 py-16">
      <div className="max-w-md space-y-6 text-center">
        <p className="eyebrow justify-center">Error 404</p>
        <h1 className="text-5xl">Page not found</h1>
        <p className="text-muted-foreground">
          This page doesn’t exist. Check the address, or head back to the home page.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Button asChild className="h-11 rounded-full px-6">
            <Link to="/">Go home</Link>
          </Button>
          <Button asChild variant="outline" className="h-11 rounded-full px-6">
            <Link to="/get-a-quote">Get a quote</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}

export function RouteErrorPage({ reset }: ErrorComponentProps) {
  const router = useRouter()

  return (
    <div className="grid min-h-[70svh] place-items-center px-6 py-16">
      <div className="max-w-md space-y-6 text-center">
        <h1 className="text-4xl">
          This page couldn’t load
        </h1>
        <p role="alert" className="text-muted-foreground">
          Please try again, or return to the home page.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Button
            onClick={() => {
              void router.invalidate()
              reset()
            }}
          >
            Try again
          </Button>
          <Button variant="outline" asChild>
            <a href="/">Go home</a>
          </Button>
        </div>
      </div>
    </div>
  )
}
