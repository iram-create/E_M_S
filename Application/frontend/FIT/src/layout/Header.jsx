// import React from "react";

const TopBar = () => {
  return (
    <header id='page-topbar' className='shadow-sm bg-white border-bottom'>
      <div className='navbar-header d-flex justify-content-between align-items-center px-4 py-2'>
        {/* LEFT SIDE */}
        <div className='d-flex align-items-center'>
          {/* Sidebar Toggle */}
          <button
            type='button'
            className='btn btn-light me-3 border'
            id='sidebar-btn'
          >
            <i className='mdi mdi-menu fs-4'></i>
          </button>

          {/* LMS LOGO/TITLE */}
          <div className='d-flex align-items-center'>
            {/* <div
              className='bg-primary text-white rounded-circle d-flex justify-content-center align-items-center me-2'
              style={{
                width: "40px",
                height: "40px",
                fontWeight: "bold",
                fontSize: "18px",
              }}
            ></div> */}

            <div>
              <h4 className='mb-0 fw-bold text-dark'>Management system</h4>

              <small className='text-muted'>Admin Dashboard</small>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        {/* <div className='d-flex align-items-center gap-3'>

          <div className='dropdown'>
            <button
              className='btn btn-light position-relative border'
              data-bs-toggle='dropdown'
            >
              <i className='fas fa-bell fs-5'></i>

              <span className='position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger'>
                3
              </span>
            </button>

            <div
              className='dropdown-menu dropdown-menu-end shadow border-0'
              style={{ width: "320px" }}
            >
              <div className='p-3 border-bottom'>
                <h6 className='mb-0 fw-bold'>Notifications</h6>
              </div>

              <div className='p-2'>
                <div className='dropdown-item py-2'>
                  📚 New exam has been created
                </div>

                <div className='dropdown-item py-2'>
                  🕒 Timetable updated successfully
                </div>

                <div className='dropdown-item py-2'>📝 Results uploaded</div>
              </div>
            </div>
          </div>


          <div className='dropdown'>
            <button
              className='btn btn-light d-flex align-items-center border px-2'
              data-bs-toggle='dropdown'
            >
              <img
                src='https://ui-avatars.com/api/?name=Admin'
                alt='admin'
                className='rounded-circle me-2'
                width='35'
                height='35'
              />

              <span className='fw-semibold text-dark'>Admin</span>
            </button>

            <div className='dropdown-menu dropdown-menu-end shadow border-0'>
              <div className='px-3 py-2 border-bottom'>
                <h6 className='mb-0'>Administrator</h6>

                <small className='text-muted'>admin@gmail.com</small>
              </div>

              <button className='dropdown-item text-danger py-2'>
                <i className='fas fa-sign-out-alt me-2'></i>
                Sign Out
              </button>
            </div>
          </div>
        </div> */}
      </div>
    </header>
  );
};

export default TopBar;
