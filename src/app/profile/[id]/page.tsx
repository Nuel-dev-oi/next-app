export default async function Userprofile({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const id = (await params).id;
  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1>Profile</h1>
      <hr />
      <p className="text-2xl">
        Profile Page
        <span className="p-2 rounded bg-orange-500 text-black ml-2">{id}</span>
      </p>
    </div>
  );
}
