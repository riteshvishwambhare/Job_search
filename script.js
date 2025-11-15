document.getElementById("job-form").addEventListener("submit", function (event) {
    event.preventDefault();
    let query = document.getElementById("query").value;
    let country = document.getElementById("country").value;
    fetchJob(query, country);
});

const fetchJob = async (query, country) => {
    const loadingPara = document.getElementById("loading");
    loadingPara.style.display = "block";

    const resultBox = document.getElementById('job-results');
    resultBox.innerHTML = "";

    //Clean query & country
    let queryParam = query.trim() === "" ? "" : query.trim();
    queryParam = queryParam.replace(/\s+/g, "%20");

    let countryParam = country.trim() === "" ? "in" : country.trim();
    countryParam = countryParam.replace(/\s+/g, "%20");

    // API URL
    const url = `https://jsearch.p.rapidapi.com/search?query=${queryParam}&page=1&num_pages=1&country=${countryParam}&date_posted=all`;
     
const options = {
	method: 'GET',
	headers: {
		'x-rapidapi-key': '19458f3139msh34818f48e982faap1ce8bcjsne743a36408e2',
		'x-rapidapi-host': 'jsearch.p.rapidapi.com'
	}
};


try {
	const response = await fetch(url, options);
	const result = await response.json();
    loadingPara.style.display = "none";
    const jobs = result.data;
    console.log(result.data);

    let output = "";
    jobs.forEach((job) => {
        output += `
                <div class="job-card">
                <div>
                    <img src="${job.employer_logo}" alt="">
                    <h3>${job.job_title}</h3>
                </div>

                <div>
                    <p><strong>Company:</strong>${job.employer_name}</p>

                    <p><strong>Location:</strong> 
                        ${job.job_city || "N/A"}, ${job.job_country || ""}
                    </p>
                    
                   <p><strong>Company Website:</strong>
                    <a href="${job.employer_website}" target="_blank" class="job-link">
                      ${job.employer_website}
                     </a>
                    </p>

                    <p><strong>Posted at :</strong>
                     ${job.job_posted_at}, <strong>platform:</strong>${job.job_publisher}
                    </p>
                    </div>
                    <div>
                    <a href="${job.url}" target="_blank" class="apply-btn">
                         Apply Here
                    </a>
                    </div>
                </div>
            `;
        });

        resultBox.innerHTML = output;
} catch (error) {
	console.error(error);
}
 
};

  
// apply_options
// : 
// Array(8)
// 0
// : 
// {publisher: 'LinkedIn', apply_link: 'https://in.linkedin.com/jobs/view/sr-java-develope…y&utm_source=google_jobs_apply&utm_medium=organic', is_direct: false}
// 1
// : 
// {publisher: 'Cutshort', apply_link: 'https://cutshort.io/job/Sr-Java-Developer-Baner-Pu…y&utm_source=google_jobs_apply&utm_medium=organic', is_direct: true}
// 2
// : 
// {publisher: 'Klimb.io', apply_link: 'https://jobs.klimb.io/neemtree/6836cd39d2995f64038…y&utm_source=google_jobs_apply&utm_medium=organic', is_direct: false}
// 3
// : 
// {publisher: 'Glassdoor', apply_link: 'https://www.glassdoor.co.in/job-listing/sr-java-de…y&utm_source=google_jobs_apply&utm_medium=organic', is_direct: false}
// 4
// : 
// {publisher: 'CATSone', apply_link: 'https://one.catsone.com/careers/87880-One-Network-…y&utm_source=google_jobs_apply&utm_medium=organic', is_direct: false}
// 5
// : 
// {publisher: 'Foundit', apply_link: 'https://www.foundit.in/job/sr-java-developer-acme-…y&utm_source=google_jobs_apply&utm_medium=organic', is_direct: true}
// 6
// : 
// {publisher: 'SimplyHired', apply_link: 'https://www.simplyhired.co.in/job/DYro6l_WQA9dabJ7…y&utm_source=google_jobs_apply&utm_medium=organic', is_direct: false}
// 7
// : 
// {publisher: 'Iitjobs', apply_link: 'https://www.iitjobs.com/job/sr-java-developer-pune…y&utm_source=google_jobs_apply&utm_medium=organic', is_direct: false}
// length
// : 
// 8
// [[Prototype]]
// : 
// Array(0)
// employer_logo
// : 
// "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-gmHENcCm--kwDeZwoXpY2cQbdpR0Y90aNtRQ&s=0"
// employer_name
// : 
// "Programming.com"
// employer_website
// : 
// "https://www.programming.com"
// job_apply_is_direct
// : 
// false
// job_apply_link
// : 
// "https://in.linkedin.com/jobs/view/sr-java-developer-at-programming-com-4322723018?utm_campaign=google_jobs_apply&utm_source=google_jobs_apply&utm_medium=organic"
// job_benefits
// : 
// null
// job_city
// : 
// "Pune"
// job_country
// : 
// "IN"
// job_description
// : 
// "Role: Java Developer\nExperience: 5+ Year's\nQualification: B.E. /B.Tech / MCA\nSkills: Java, Core Java, Springboot, Microservices, Advance Java\nLocation Pune\n\nImmediate joiner\n\nInterested candidates kindly share your cv on pradnya.bhalerao@programming.com\n\nCompany Description\n\nWelcome to Programming.com, a premier software solution and digital transformation partner with over 13+ years of continuous growth and a global presence. We collaborate with clients across diverse industries and uphold our commitment to excellence with over 2000+ dedicated employees. Our services encompass a wide range of Agile development solutions, from AI and Machine Learning to Cloud Enablement & DevOps.\n\nRole Description\n\nThis is a full-time on-site Sr. Java Developer role located in Pune at Programming.com. The Sr. Java Developer will be responsible for software development, working with Microservices, the Spring Framework, and Java on a daily basis.\n\nQualifications\n• Strong skills in Software Development and Programming\n• Experience with Microservices and the Spring Framework\n• Proficiency in Java programming language\n• Knowledge of Object-Oriented Programming principles\n• Bachelor's degree in Computer Science or related field\n• Excellent problem-solving and analytical skills\n• Ability to work effectively in a team environment"
// job_employment_type
// : 
// "Full-time"
// job_employment_types
// : 
// ['FULLTIME']
// job_google_link
// : 
// "https://www.google.com/search?q=jobs&gl=us&hl=en&udm=8#vhid=vt%3D20/docid%3DcCPbtNmr4Qc3wGS1AAAAAA%3D%3D&vssid=jobs-detail-viewer"
// job_highlights
// : 
// {}
// job_id
// : 
// "cCPbtNmr4Qc3wGS1AAAAAA=="
// job_is_remote
// : 
// false
// job_latitude
// : 
// 18.5246091
// job_location
// : 
// "Pune, Maharashtra, India"
// job_longitude
// : 
// 73.8786239
// job_max_salary
// : 
// null
// job_min_salary
// : 
// null
// job_onet_job_zone
// : 
// "4"
// job_onet_soc
// : 
// "15113200"
// job_posted_at
// : 
// "18 hours ago"
// job_posted_at_datetime_utc
// : 
// "2025-11-14T12:00:00.000Z"
// job_posted_at_timestamp
// : 
// 1763121600
// job_publisher
// : 
// "LinkedIn"