import Image from 'next/image'

export function Profile() {
  return (
    <section className="mb-12">
      <div className="flex flex-col md:flex-row items-center gap-8">
        <div className="relative w-64 h-64 rounded-full overflow-hidden">
          <Image
            src="/doctor-photo.jpg"
            alt="Фото лікаря"
            fill
            className="object-cover"
          />
        </div>
        <div className="text-center md:text-left">
          <h1 className="text-3xl font-bold mb-4">Микола</h1>
          <h2 className="text-xl text-gray-600 mb-4">Пластичний хірург</h2>
          <p className="text-gray-700 max-w-2xl">
            Професійний пластичний хірург з багаторічним досвідом. 
            Спеціалізуюся на естетичній та реконструктивній хірургії, 
            використовую сучасні методики та технології.
          </p>
        </div>
      </div>
    </section>
  )
}
