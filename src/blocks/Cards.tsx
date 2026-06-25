export const CardsBlock = ({ items }: any) => (
  <section className="py-24 bg-white dark:bg-gray-900">
    <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
      {items?.map((item: any, i: number) => (
        <div key={i} className="p-8 border rounded-lg bg-card">
          <h3 className="text-2xl font-bold mb-4 text-primary dark:text-secondary">{item.title}</h3>
          <p className="text-gray-600 dark:text-gray-400">{item.description}</p>
        </div>
      ))}
    </div>
  </section>
)
