'use client';

import { usePathname } from "next/navigation";
import Link from "next/link";

const Menu = () => {
    const pathname= usePathname();
    return (
        <>
            <nav>
                <ul>
                    <li>
                        <Link href="/" className={pathname==="/"? "active": ""} id="link">Home</Link>
                    </li>
                    <li>
                        <Link href="/input" className={pathname==="/input"?"active": ""} id="link">Input</Link>
                    </li>
                    <li>
                        <Link href="/show" className={pathname==="/show"?"active": ""} id="link">Show</Link>
                    </li>
                </ul>
            </nav>
        </>
    );
}

export default Menu;