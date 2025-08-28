import UserCard from "@/components/UserCard"

const AdminPage = () => {
  return (
    <div className="p-4 flex gap-4 flex-col md:flex-row">
      {/* Left Section */}
      <div className="w-full md:w-2/3 bg-red-200 p-4 gap-4 justify-between"> 
      {/*User Card */}
      <UserCard type="student"/>
      <UserCard type="admin"/>
      <UserCard type="teacher"/>
      <UserCard type="parent"/>
      </div>
      {/* Right Section */}
      <div className="w-full md:w-1/3 bg-blue-200 p-4">Right Section</div>


    </div>
  )
}

export default AdminPage