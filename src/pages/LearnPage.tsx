import { Link } from 'react-router-dom';

export default function LearnPage() {
  return (
    <div className="min-h-screen bg-parchment p-6 flex flex-col items-center justify-center text-center">
      <h1 className="font-caveat text-6xl text-pine mb-4">Your Courses</h1>
      <p className="text-depth text-xl mb-8">You haven't generated any materials yet.</p>
      <Link to="/create" className="bg-ember text-white px-8 py-3 rounded-full font-bold shadow-lg hover:scale-105 transition-transform">
        Create New Material
      </Link>
    </div>
  );
}
