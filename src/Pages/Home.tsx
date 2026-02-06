
const Home = () => {
  return (
    <div>
       <section className="relative h-175 flex items-center px-10 lg:px-20 pt-20">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=2070" 
          className="w-full h-full object-cover" 
          alt="background"
        />
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      <div className="relative z-10 max-w-3xl text-white">
        <h3 className="text-amber-400 font-bold mb-4">High Quality Construction Solutions!</h3>
        <h1 className="text-5xl md:text-7xl font-extrabold mb-6">Provide Effective Building Solutions!</h1>
        <p className="text-lg text-gray-200 mb-10">A leading developer of A-grade projects in USA.</p>
        <div className="flex gap-4">
          <button className="bg-amber-400 text-black font-bold py-4 px-8 rounded hover:bg-amber-500 transition">More About Us</button>
          <button className="bg-white text-black font-bold py-4 px-8 rounded border-b-4 border-amber-400">Our Services</button>
        </div>
      </div>
    </section>
    </div>
  );
};

export default Home;