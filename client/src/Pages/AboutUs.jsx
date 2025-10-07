import Header from '../Components/Header';
import {Link} from 'react-router-dom';
import Footer from '../Components/Footer';

export default function AboutUs() {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
       <Header />  

      <main className="pt-20 px-auto mx-12">
        <section className="mb-16">
          <h2 className="text-4xl font-bold mb-4">Connecting Artists and Communities</h2>
          <p className="text-lg text-gray-300 leading-relaxed">
            Our platform bridges the gap between artists and their local communities. Whether you're a painter, musician, dancer, or any kind of creative, we make it easy to share your talents and organize events that inspire connection and creativity.
          </p>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-semibold mb-4">Create & Join Events Effortlessly</h2>
          <p className="text-lg text-gray-300 leading-relaxed">
            Artists can seamlessly create events and showcase their work. Community members can discover, sign up for, and attend these events with just a few clicks. We empower both artists and audiences to engage meaningfully.
          </p>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-semibold mb-4">Our Mission</h2>
          <p className="text-lg text-gray-300 leading-relaxed">
            We believe in the transformative power of art to bring people together. Our mission is to foster vibrant, creative communities by making it easy for artists to connect, collaborate, and share their passion with others.
          </p>
        </section>

        <section>
          <h2 className="text-3xl font-semibold mb-4">Get Involved</h2>
          <p className="text-lg text-gray-300 leading-relaxed">
            Ready to dive in? Sign up as an artist to start creating events, or join as a community member to explore and attend inspiring experiences near you.
          </p>
          <div className="my-6 flex gap-4 ">
           <Link to ='/signup' className="py-2 px-3 text-sm bg-[#502] rounded hover:font-bold text-white

         bg-[#502] brightness-90 hover:brightness-125 text-white hover:bg-[#502] text-lg">Get Started</Link>
            {/* <a href="/events" className="bg-gray-800 hover:bg-gray-700 text-white py-3 px-6 rounded-lg transition">Browse Events</a> */}
          </div>
        </section>
      </main>

     <Footer />
    </div>
  );

}