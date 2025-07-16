import './Editprofile.css';
export default function Editprofile(){
    return(
        <div className='edit-profile rounded-4'>
            <div className='d-flex justify-content-between mx-4 mt-5'>
                <h5 className='fw-normal opacity-75'>Edit Profile</h5>
                <button className='profile-setting rounded-2  border-0 px-4 fw-semibold py-2 text-white'>
                    setting
                </button>
            </div>
            <h5 className='opacity-75 fw-normal ms-3 my-4 ps-1'>User Information</h5>
            <div className='row mx-2'>
                <div className='col-6 mb-3'>
                    <label>Username</label><br/>
                    <input className='rounded w-100 border p-2 border-secondary mt-2' type='text' placeholder='  lucky.jesse'></input>
                </div>
                <div className='col-6 mb-3'>
                    <label>Email address</label><br/>
                    <input className='rounded w-100 border p-2 border-secondary mt-2' type='email' placeholder='  jesse@example.com'></input>
                </div>
                <div className='col-6 mb-3'>
                    <label>First name</label><br/>
                    <input className='rounded w-100 border p-2 border-secondary mt-2' type='text' placeholder='  Jesse'></input>
                </div>
                <div className='col-6 mb-3'>
                    <label>Last name</label><br/>
                    <input className='rounded w-100 border p-2 border-secondary mt-2' type='text' placeholder='  Lucky'></input>
                </div>
            </div>
            <h5 className='opacity-75 fw-normal ms-3 my-4 ps-1'>Contact Information</h5>
            <div className='mx-3'>
                <label>Address</label>
                <input className='rounded w-100 border p-2 border-secondary mt-2' type='text' placeholder='Bld Mihail Kogalniceanu, nr. 8 Bl 1, Sc 1, Ap 09'></input>
            </div>
            <div className='row mx-2 my-3'>
                <div className='col-4 mb-3'>
                    <label>City</label><br/>
                    <input className='rounded w-100 border p-2 border-secondary mt-2' type='text' placeholder='  New York'></input>
                </div>
                <div className='col-4 mb-3'>
                    <label>Country</label><br/>
                    <input className='rounded w-100 border p-2 border-secondary mt-2' type='email' placeholder='  jesse@example.com'></input>
                </div>
                <div className='col-4 mb-3'>
                    <label>Postal code</label><br/>
                    <input className='rounded w-100 border p-2 border-secondary mt-2' type='text' placeholder='  Jesse'></input>
                </div>
            </div>
            <h5 className='opacity-75 fw-normal ms-3 my-3 ps-1'>About me</h5>
            <div className='mx-3'>
                <label>About me</label>
                <input className='rounded w-100 border p-2 border-secondary mt-2' type='text' placeholder='A beautiful Dashboard for Bootstrap 5. It is Free and Open Source.'></input>
            </div>
        </div>
    )
}