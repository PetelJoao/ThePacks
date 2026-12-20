export default function ErrorPage() {
    return (
        <div className="flex min-h-screen items-center justify-center">
            <div className="text-center">
                <h1 className="text-2xl font-bold mb-4">Auth Error</h1>
                <p>Sorry, something went wrong with the authentication process.</p>
                <a href="/login" className="mt-4 inline-block text-blue-600 hover:underline">
                    Go back to Login
                </a>
            </div>
        </div>
    )
}
