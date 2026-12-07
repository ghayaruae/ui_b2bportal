# Google Maps Integration Project

This project integrates Google Maps with a search feature to manage user address information. It allows users to search for locations and automatically fills in the address, city, and zip code fields.

## Project Structure

```
google-maps-integration
├── public
│   ├── index.html          # Main HTML document for the application
├── src
│   ├── components
│   │   ├── ManageAddress.js # Component for managing user address information
│   │   └── GoogleMapsSearch.js # Component for Google Maps search integration
│   ├── App.js              # Main application component
│   ├── index.js            # Entry point of the React application
│   └── styles
│       └── App.css        # CSS styles for the application
├── package.json            # npm configuration file
├── .env                    # Environment variables (e.g., Google Maps API key)
└── README.md               # Project documentation
```

## Setup Instructions

1. **Clone the repository:**
   ```
   git clone <repository-url>
   cd google-maps-integration
   ```

2. **Install dependencies:**
   ```
   npm install
   ```

3. **Set up environment variables:**
   Create a `.env` file in the root directory and add your Google Maps API key:
   ```
   REACT_APP_GOOGLE_MAPS_API_KEY=your_api_key_here
   ```

4. **Run the application:**
   ```
   npm start
   ```

## Usage

- The application allows users to search for addresses using the Google Maps search feature.
- Once a location is selected, the address, city, and zip code fields in the ManageAddress component will be automatically populated.

## Contributing

Feel free to submit issues or pull requests for improvements or bug fixes. 

## License

This project is licensed under the MIT License.