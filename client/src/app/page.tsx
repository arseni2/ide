//TODO: использовать monaco
import Link from "next/link";

export default function Home() {
    return (
        <div>
            <Link href={"/dashboard"}>dashboard</Link>
            <Link href={"/auth"}>login</Link>
        </div>
    );
}
