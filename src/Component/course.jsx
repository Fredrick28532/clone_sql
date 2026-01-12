
function Course() {
    return (
      <div className="course">
        <div>
          <h2>Our Top Courses</h2>
          <p>Take a look at some of our popular courses</p>
          <div>
            <a href="#">View all Courses</a>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              height="24px"
              viewBox="0 -960 960 960"
              width="24px"
              fill=" #00208a"
            >
              <path d="M504-480 320-664l56-56 240 240-240 240-56-56 184-184Z" />
            </svg>
          </div>
          <div className="course-card" style={{backgroundColor:"#d5f3f1", boxShadow:"2px 10px 30px rgba(172, 236, 183, 0.77)",}}>
            <img
              src="https://sqi.edu.ng/wp-content/uploads/2023/01/software-engineering-630x330-1.webp"
              alt="Software Engineering imade"
            />
            <h2>Software Engineering</h2>
            <p>
              Software Engineering is one of the most in-demand jobs across the
              globe today.Software Engineers are also known as programmers,
              developers or coders. They are the ones behind all the apps and
              software you use today either on your ….
            </p>
            <div>
              <a href="#">Learn More</a>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                height="24px"
                viewBox="0 -960 960 960"
                width="24px"
                fill=" #00208a"
              >
                <path d="M504-480 320-664l56-56 240 240-240 240-56-56 184-184Z" />
              </svg>
            </div>
          </div>

          <div style={{backgroundColor:"#e0d5c0", boxShadow:"2px 10px 30px rgba(172, 236, 183, 0.77)"}} className="course-card">
            <img
              src="https://sqi.edu.ng/wp-content/uploads/2023/03/product.jpg"
              alt="UI/UX – Product Design image"
            />
            <h2>UI/UX – Product Design</h2>
            <p>
              More than ever before individuals and businesses are relying on
              digital products and services. From online meeting tools to
              finance, from e-commerce platforms to healthcare and food
              apps.Making an intuitive digital product design is even more
              import at this time as it…
            </p>
            <div>
              <a href="#">Learn More</a>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                height="24px"
                viewBox="0 -960 960 960"
                width="24px"
                fill=" #00208a"
              >
                <path d="M504-480 320-664l56-56 240 240-240 240-56-56 184-184Z" />
              </svg>
            </div>
          </div>
        </div>

        <div>
          <div className="course-card" style={{backgroundColor:"#EEEFBD",border:"1px solid black",borderRadius:"10px",boxShadow:"20px 40px 50px rgba(255, 223, 218, 0.87)",}}>
            <img
              src="https://sqi.edu.ng/wp-content/uploads/2023/01/DATA-SQI.jpg"
              alt="Data Science & Analysis frame"
            />
            <h2>Data Science & Analysis</h2>
            <p>
              The eruption of data is transforming indiviuals and businesses.
              Companies either big or small are now expecting their business
              decisions to be based on data-led insight. Data specialists have a
              tremendous impact on…
            </p>
            <div>
              <a href="#">Learn More</a>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                height="24px"
                viewBox="0 -960 960 960"
                width="24px"
                fill=" #00208a"
              >
                <path d="M504-480 320-664l56-56 240 240-240 240-56-56 184-184Z" />
              </svg>
            </div>
          </div>
          <div className="course-card" style={{backgroundColor:"#dfd5e8",border:"1px solid black",boxShadow:"20px 40px 50px rgba(255, 223, 218, 0.87)",}}>
            <img
              src="https://sqi.edu.ng/wp-content/uploads/2023/03/digital-literacy.jpg"
              alt="Digital Literacy image"
            />
            <h2>Digital Literacy</h2>
            <p>
              This course is designed to prepare you for success in a modern
              world full of computers—not only the traditional computers such as
              desktop and notebook PCs but also computers that you interact with
              in other places too, like your bank’s ATM or your employer’s
              computerized cash register. In this course, you will learn about
              the technologies that drive our computerized society…
            </p>
            <div>
              <a href="#">Learn More</a>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                height="24px"
                viewBox="0 -960 960 960"
                width="24px"
                fill="#00208a"
              >
                <path d="M504-480 320-664l56-56 240 240-240 240-56-56 184-184Z" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    );
    
}
export default Course;