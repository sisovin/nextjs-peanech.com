import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function Hero() {
  return (
    <section className="relative text-white py-20">
      <div
        className="absolute inset-0 bg-gradient-to-r from-blue-600 to-blue-800 bg-cover bg-center"
        style={{
          backgroundImage: "linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url('https://placehold.co/1600x600/2563eb/ffffff?text=Phnom+Penh+Skyline')"
        }}
      ></div>
      <div className="relative container mx-auto px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Find Your Dream Property in Cambodia
        </h1>
        <p className="text-xl mb-8 max-w-3xl mx-auto">
          Discover thousands of properties for sale and rent across Phnom Penh, Siem Reap, Sihanoukville and more
        </p>

        <div className="bg-white rounded-lg p-6 max-w-6xl mx-auto shadow-lg">
          <form className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <div className="md:col-span-1">
              <Input
                type="text"
                placeholder="Search by location, property name, or keyword..."
                className="w-full"
              />
            </div>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="All Property Types" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Property Types</SelectItem>
                <SelectItem value="house">House</SelectItem>
                <SelectItem value="land">Land</SelectItem>
                <SelectItem value="apartment">Apartment/Condo</SelectItem>
                <SelectItem value="commercial">Commercial</SelectItem>
                <SelectItem value="villa">Villa</SelectItem>
                <SelectItem value="townhouse">Townhouse</SelectItem>
              </SelectContent>
            </Select>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="For Sale or Rent" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">For Sale or Rent</SelectItem>
                <SelectItem value="sale">For Sale</SelectItem>
                <SelectItem value="rent">For Rent</SelectItem>
              </SelectContent>
            </Select>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="All Locations" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Locations</SelectItem>
                <SelectItem value="phnom-penh">Phnom Penh</SelectItem>
                <SelectItem value="siem-reap">Siem Reap</SelectItem>
                <SelectItem value="sihanoukville">Sihanoukville</SelectItem>
                <SelectItem value="kep">Kep</SelectItem>
                <SelectItem value="kampot">Kampot</SelectItem>
                <optgroup label="Phnom Penh Districts">
                  <option value="bkk1">BKK1</option>
                  <option value="toul-kork">Toul Kork</option>
                  <option value="chamkarmon">Chamkarmon</option>
                  <option value="daun-penh">Daun Penh</option>
                  <option value="7makara">7 Makara</option>
                </optgroup>
              </SelectContent>
            </Select>
            <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
              Search Properties
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}