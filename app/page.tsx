import Link from 'next/link'

const HomePage = () => {
    return (
        <div className="grid h-dvh place-items-center bg-gray-100">
            <Link href="/sign-in">Sign in</Link>
        </div>
    )
}

export default HomePage
