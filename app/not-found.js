import Link from 'next/link';
export default function NotFound() {
 return (
 <main className="not-found">
 <h1>Not found</h1>
 <p>Nie ma takiej strony.</p>
 <p>
 <Link href="/">Wróć na stronę główną</Link>
 </p>
 </main>
 );
}