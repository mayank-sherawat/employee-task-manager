const employees = [
  {
    "id": 1,
    "firstname": "Aarav",
    "email": "employee1@example.com",
    "password": "123",
    "taskCount": {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 0
    },
    "tasks": [
      {
        "title": "Design Homepage",
        "description": "Create UI mockups for homepage",
        "date": "2025-08-25",
        "category": "Design",
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false
      },
      {
        "title": "Fix Navbar Bug",
        "description": "Resolve mobile responsiveness issue",
        "date": "2025-08-27",
        "category": "Development",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      },
      {
        "title": "Write Test Cases",
        "description": "Prepare unit test cases for login API",
        "date": "2025-08-30",
        "category": "Testing",
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false
      }
    ]
  },
  {
    "id": 2,
    "firstname": "Ishita",
    "email": "employee2@example.com",
    "password": "123",
    "taskCount": {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1
    },
    "tasks": [
      {
        "title": "Build Dashboard",
        "description": "Develop analytics dashboard for admin",
        "date": "2025-08-26",
        "category": "Development",
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false
      },
      {
        "title": "Research API",
        "description": "Check feasibility of third-party API integration",
        "date": "2025-08-28",
        "category": "Research",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      },
      {
        "title": "Team Meeting",
        "description": "Discuss sprint goals with team",
        "date": "2025-08-29",
        "category": "Management",
        "active": false,
        "newTask": false,
        "completed": false,
        "failed": true
      }
    ]
  },
  {
    "id": 3,
    "firstname": "Vihaan",
    "email": "employee3@example.com",
    "password": "123",
    "taskCount": {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 0
    },
    "tasks": [
      {
        "title": "Optimize Images",
        "description": "Compress assets for better performance",
        "date": "2025-08-25",
        "category": "Development",
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false
      },
      {
        "title": "Write Documentation",
        "description": "Add setup guide for new developers",
        "date": "2025-08-27",
        "category": "Documentation",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      },
      {
        "title": "Fix Footer",
        "description": "Resolve overlap issue in footer section",
        "date": "2025-08-29",
        "category": "Development",
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false
      }
    ]
  },
  {
    "id": 4,
    "firstname": "Ananya",
    "email": "employee4@example.com",
    "password": "123",
    "taskCount": {
      active: 2,
      newTask: 1,
      completed: 0,
      failed: 1
    },
    "tasks": [
      {
        "title": "Client Feedback",
        "description": "Incorporate client suggestions in project",
        "date": "2025-08-26",
        "category": "Management",
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false
      },
      {
        "title": "Set Up CI/CD",
        "description": "Automate deployment pipeline",
        "date": "2025-08-30",
        "category": "DevOps",
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false
      },
      {
        "title": "Fix API Response",
        "description": "Correct error handling in API",
        "date": "2025-09-01",
        "category": "Backend",
        "active": false,
        "newTask": false,
        "completed": false,
        "failed": true
      }
    ]
  },
  {
    "id": 5,
    "firstname": "Rohan",
    "email": "employee5@example.com",
    "password": "123",
    "taskCount": {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1
    },
    "tasks": [
      {
        "title": "Create Login Page",
        "description": "Design and develop login component",
        "date": "2025-08-25",
        "category": "Frontend",
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false
      },
      {
        "title": "Bug Fix - Signup",
        "description": "Resolve signup validation errors",
        "date": "2025-08-26",
        "category": "Frontend",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      },
      {
        "title": "Database Cleanup",
        "description": "Remove old test records",
        "date": "2025-08-28",
        "category": "Database",
        "active": false,
        "newTask": false,
        "completed": false,
        "failed": true
      }
    ]
  }
]


 const admin = [{
        "firstname": "Admin",
        "id": 1,
        "email": "admin@example.com",
        "password": "123"
    
 }]

export const setLocalStorage = () =>{
    localStorage.setItem("employees",JSON.stringify(employees))
    localStorage.setItem("admin",JSON.stringify(admin))

}

export const getLocalStorage = () =>{
    const employees = JSON.parse(localStorage.getItem("employees"))
    const admin = JSON.parse(localStorage.getItem("admin"))

    return{employees,admin}
    
}

