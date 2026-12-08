import './Editprofile.css';

const userFields = [
    { id: 'username', label: 'Username', type: 'text', placeholder: 'lucky.jesse' },
    { id: 'email', label: 'Email address', type: 'email', placeholder: 'jesse@example.com' },
    { id: 'first-name', label: 'First name', type: 'text', placeholder: 'Jesse' },
    { id: 'last-name', label: 'Last name', type: 'text', placeholder: 'Lucky' },
];

const contactFields = [
    { id: 'city', label: 'City', type: 'text', placeholder: 'New York' },
    { id: 'country', label: 'Country', type: 'text', placeholder: 'United States' },
    { id: 'postal-code', label: 'Postal code', type: 'text', placeholder: '10001' },
];

export default function EditProfile(){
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
                {userFields.map((field) => (
                    <div className='col-6 mb-3' key={field.id}>
                        <label htmlFor={`profile-${field.id}`}>{field.label}</label><br/>
                        <input id={`profile-${field.id}`} className='rounded w-100 border p-2 border-secondary mt-2' type={field.type} placeholder={field.placeholder}/>
                    </div>
                ))}
            </div>
            <h5 className='opacity-75 fw-normal ms-3 my-4 ps-1'>Contact Information</h5>
            <div className='mx-3'>
                <label htmlFor='profile-address'>Address</label>
                <input id='profile-address' className='rounded w-100 border p-2 border-secondary mt-2' type='text' placeholder='Bld Mihail Kogalniceanu, nr. 8 Bl 1, Sc 1, Ap 09'/>
            </div>
            <div className='row mx-2 my-3'>
                {contactFields.map((field) => (
                    <div className='col-4 mb-3' key={field.id}>
                        <label htmlFor={`profile-${field.id}`}>{field.label}</label><br/>
                        <input id={`profile-${field.id}`} className='rounded w-100 border p-2 border-secondary mt-2' type={field.type} placeholder={field.placeholder}/>
                    </div>
                ))}
            </div>
            <h5 className='opacity-75 fw-normal ms-3 my-3 ps-1'>About me</h5>
            <div className='mx-3'>
                <label htmlFor='profile-about'>About me</label>
                <input id='profile-about' className='rounded w-100 border p-2 border-secondary mt-2' type='text' placeholder='A beautiful Dashboard for Bootstrap 5. It is Free and Open Source.'/>
            </div>
        </div>
    )
}
