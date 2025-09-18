# SF Pickleball Courts - Real-Time Availability

A modern web application that shows real-time availability of pickleball courts in San Francisco, California.

## Features

### 🏓 Real-Time Court Information
- **10 authentic San Francisco pickleball locations** including Julius Kahn Playground, Sunset Recreation Center, Crocker Amazon, and more
- **Live availability status** with color-coded indicators (Available, Busy, Reserved, Maintenance)
- **Automatic updates** every 5 minutes with simulated real-time data
- **Next available time** displayed for busy courts

### 🔍 Advanced Filtering
- **Filter by District**: Richmond, Sunset, Mission, SOMA, Pacific Heights, Castro, Marina
- **Filter by Availability**: Available Now, Currently Busy, Reservable Today
- **Filter by Court Type**: Dedicated Pickleball vs Shared Tennis/Pickleball courts

### 📱 Responsive Design
- **Mobile-first design** that works on all devices
- **Modern, clean interface** with intuitive navigation
- **Accessibility features** with proper contrast and keyboard navigation

### 📍 Detailed Court Information
For each court, you'll see:
- **Location and address**
- **Number of courts available**
- **Court type** (dedicated vs shared)
- **Open play hours**
- **Amenities**: nets provided, lighting, restrooms, parking
- **Reservation information**

## Quick Start

1. **Open** `index.html` in any modern web browser
2. **Browse** all courts or use filters to find specific locations
3. **Click "Reserve Now"** buttons to be directed to the SF Recreation & Parks reservation system
4. **Use the refresh button** to get the latest court availability

## Court Locations Included

- **Julius Kahn Playground** (Pacific Heights) - 6 dedicated courts
- **Sunset Recreation Center** (Sunset) - 4 dedicated courts with lighting
- **Crocker Amazon Playground** (Sunset) - 8 dedicated courts with lighting
- **Mission Recreation Center** (Mission) - 2 shared courts
- **Balboa Park Tennis Courts** (Richmond) - 3 shared courts
- **Alice Chalmers Playground** (Richmond) - 2 dedicated courts
- **Dolores Park Tennis Courts** (Castro) - 2 shared courts
- **Marina Green Courts** (Marina) - 4 shared courts
- **South Park Recreation Center** (SOMA) - 2 dedicated courts
- **Golden Gate Park Tennis Complex** (Richmond) - 6 shared courts

## How It Works

### Data Simulation
Since real-time integration with SF Recreation & Parks' Spotery system requires API access, this website uses intelligent data simulation that:
- **Mimics realistic usage patterns** based on time of day
- **Updates availability** every 5 minutes
- **Provides accurate court information** based on actual SF locations
- **Simulates peak hours** (morning 6-9 AM, evening 5-8 PM)

### Reservation Integration
In a production environment, the "Reserve Now" buttons would integrate directly with:
- **SF Recreation & Parks Spotery system**
- **Real-time availability data**
- **Actual reservation booking**

## Technical Details

### Built With
- **HTML5** - Semantic markup for accessibility
- **CSS3** - Modern grid layout with responsive design
- **Vanilla JavaScript** - No framework dependencies, fast loading
- **Font Awesome** - Professional icons
- **Google Fonts** (Inter) - Clean, readable typography

### Browser Support
- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

### Performance
- **Fast loading** - No external dependencies except fonts and icons
- **Lightweight** - Optimized CSS and JavaScript
- **Responsive images** and icons
- **Smooth animations** and transitions

## Customization

### Adding New Courts
Edit the `courtsData` array in `script.js` to add new locations:

```javascript
{
    id: 11,
    name: "New Court Name",
    district: "District Name",
    address: "Street Address",
    courts: 4,
    type: "dedicated", // or "shared"
    status: "available",
    // ... other properties
}
```

### Styling Changes
Modify `styles.css` to customize:
- **Color scheme** - Update CSS custom properties
- **Layout** - Adjust grid and flexbox properties
- **Typography** - Change font families and sizes
- **Animations** - Modify transition and animation durations

## Future Enhancements

- **Real API integration** with SF Recreation & Parks
- **User accounts** and reservation history
- **Push notifications** for court availability
- **Map integration** with directions
- **Weather integration** for outdoor courts
- **Court reviews and ratings**
- **Tournament and event scheduling**

## License

This is a demonstration project. For production use with real SF Recreation & Parks data, proper permissions and API access would be required.

---

**Disclaimer**: This is an unofficial website. For official court information and reservations, visit [sfrecpark.org](https://sfrecpark.org).
