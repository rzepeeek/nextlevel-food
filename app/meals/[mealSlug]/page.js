export default async function MealDetailsPage({ params }) {
 const { mealSlug } = await params;
 return (
 <main>
 <h1>Meal Details</h1>
 <p>Adres tej strony kończy się na: {mealSlug}</p>
 </main>
 );
}

export const metadata = {
 title: 'All Meals – NextLevel Food',
};