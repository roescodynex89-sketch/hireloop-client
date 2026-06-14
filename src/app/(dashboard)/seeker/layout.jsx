export const metadata = {
  title: "Seeker Profile | HireLoop",
  description: "Manage your applications and subscription profile",
};

export default function SeekerLayout({ children }) {
  return (
    <div className="min-h-screen bg-[#0b0f19] pt-28 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {children}
      </div>
    </div>
  );
}