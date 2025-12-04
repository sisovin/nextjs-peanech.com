import Image from 'next/image';

const partners = [
  'CBRE',
  'Knight Frank',
  'VTrust Group',
  'Habitat Group',
  'Realty Cambodia',
  'Sokha Group',
  'Borey Peng Huoth',
  'Golden Gate'
];

export default function PartnersSection() {
  return (
    <section className="py-16 bg-gray-100">
      <div className="container mx-auto px-4 text-center">
        <p className="text-gray-600 text-lg mb-8 uppercase tracking-wide">
          TRUSTED BY CAMBODIA&apos;S LEADING REAL ESTATE PROFESSIONALS
        </p>
        <div className="flex flex-wrap justify-center items-center gap-8">
          {partners.map((partner, index) => (
            <div key={index} className="text-gray-700 font-bold text-lg px-4 py-2">
              {partner}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}