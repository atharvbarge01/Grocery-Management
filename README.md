# Grocery Management Application

A modern, responsive Grocery Management application built with Spring Boot and Java. This application allows you to create, edit, update, and delete grocery items with a beautiful UI.

## Features

- ✅ Create new grocery items with name, category, quantity, unit, and price
- ✅ Edit existing grocery items
- ✅ Delete grocery items
- ✅ View real-time statistics (Total Items, Total Quantity, Total Value)
- ✅ Responsive design that works on desktop and mobile
- ✅ Beautiful and modern UI with Bootstrap
- ✅ Automatic calculation of total grocery value

## Prerequisites

- Java 8 or higher
- Maven 3.6 or higher

## How to Run

1. **Clone or download this project**

2. **Open a terminal in the project root directory**

3. **Build and run the application using Maven:**

```bash
mvn clean install
mvn spring-boot:run
```

Or use the Spring Boot Maven plugin:

```bash
mvn spring-boot:run
```

4. **Open your browser and navigate to:**

```
http://localhost:8080
```

## Project Structure

```
java/
├── pom.xml
├── README.md
└── src/
    └── main/
        ├── java/
        │   └── com/
        │       └── todolist/
        │           ├── TodoListApplication.java
        │           ├── controller/
        │           │   └── GroceryController.java
        │           ├── model/
        │           │   └── Grocery.java
        │           └── repository/
        │               └── GroceryRepository.java
        └── resources/
            ├── application.properties
            └── static/
                ├── index.html
                ├── styles.css
                └── app.js
```

## Technology Stack

- **Backend:** Spring Boot 2.7.18
- **Database:** H2 (in-memory)
- **Frontend:** HTML5, CSS3, JavaScript
- **UI Framework:** Bootstrap 5.3
- **Icons:** Font Awesome 6.4

## API Endpoints

- `GET /api/groceries` - Get all groceries
- `GET /api/groceries/{id}` - Get a specific grocery item
- `POST /api/groceries` - Create a new grocery item
- `PUT /api/groceries/{id}` - Update a grocery item
- `DELETE /api/groceries/{id}` - Delete a grocery item

## Database

The application uses H2 in-memory database. Data will be persisted during the session. To access the H2 console:

```
http://localhost:8080/h2-console
```

JDBC URL: `jdbc:h2:mem:tododb`
Username: `sa`
Password: (leave empty)

## Features in Detail

### Add Grocery Item
- Fill in the form with:
  - **Name** (required): Item name (e.g., "Apples")
  - **Category** (optional): Category (e.g., "Fruits", "Vegetables")
  - **Quantity** (required): Number of items
  - **Unit** (optional): Unit of measurement (kg, g, L, ml, pcs, pack)
  - **Price** (optional): Price per unit
- Click "Add Grocery Item" button to create a new item

### Edit Grocery Item
- Click the "Edit" button on any grocery item
- The form will be pre-filled with the item details
- Update the fields and submit to save changes

### Delete Grocery Item
- Click the "Delete" button on any grocery item
- Confirm the deletion in the confirmation dialog

### Statistics
- View real-time statistics showing:
  - **Total Items:** Number of grocery items
  - **Total Quantity:** Sum of all quantities
  - **Total Value:** Total calculated value (price × quantity) of all items

## Responsive Design

The application is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile phones

The UI automatically adapts to different screen sizes for the best user experience.

## Troubleshooting

### Port Already in Use
If port 8080 is already in use, you can change it in `src/main/resources/application.properties`:
```properties
server.port=8081
```

### Build Errors
Make sure you have the correct versions of Java and Maven:
- Java: 8 or higher
- Maven: 3.6 or higher

## License

This project is open source and available for personal and educational use.
