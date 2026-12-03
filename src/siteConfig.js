// START HERE: update the text and image paths for the actual practice.
// All names, phone/fax numbers, hours, provider details, and photos should
// be verified with the office before publishing this site.
import adityaMuthuImage from '../assests/aditya_muthu.webp';
import annaGlickmanImage from '../assests/anna_glickman.webp';
import geraldMuthuImage from '../assests/gerald_muthu.PNG';

export const site = {
  practiceName: 'Oasis Health Center', // Change if the official business name differs
  practiceType: 'Primary Care',
  heroEyebrow: 'WELCOME TO OUR PRACTICE',
  heroTitle: 'Primary care with a personal touch.',
  heroDescription:
    'Welcome to Oasis Health Center. We are a primary care office focused on helping patients feel informed, comfortable, and supported. Learn more about our team and how to get in touch.',
  aboutHeading: 'Your local primary care office.',
  aboutDescription:
    'office description.',
  aboutHighlight: 'services offered.',

  // Add a real, authorized exterior photo in public/ and reference it here.
  buildingImage: './office-building.png',
  buildingImageAlt: 'Exterior of Oasis Health Center office building',

  // Use only approved provider names, credentials, biographies and photos.
  // Current headshots are imported from the project's assests/ folder above.
  providers: [
    { name: 'Dr. Gerald Muthu, MD', title: 'Credentials', bio: 'bio.', image: geraldMuthuImage},
    { name: 'Aditya Muthu, NP', title: 'Credentials', bio: 'bio', image: adityaMuthuImage},
    { name: 'Anna Glickman, NP', title: 'Credentials', bio: 'bio', image: annaGlickmanImage },
  ],

  hours: [
    { day: 'Monday', time: '8:00 AM - 5:00 PM' },
    { day: 'Tuesday', time: '8:00 AM - 5:00 PM' },
    { day: 'Wednesday', time: '8:00 AM - 5:00 PM' },
    { day: 'Thursday', time: '8:00 AM - 5:00 PM' },
    { day: 'Friday', time: '8:00 AM - 12:00 PM' },
    { day: 'Saturday', time: 'Closed' },
    { day: 'Sunday', time: 'Closed' },
  ],
  phoneDisplay: '(520) 876-0478',
  phoneHref: '+15208760478', // Example: '+15205550123' once verified
  faxDisplay: '(520) 876-0484',
  addressLine1: '1653 E. McMurray Blvd., Suite 132',
  addressLine2: 'Casa Grande, AZ 85122',
  mapsUrl: 'https://maps.app.goo.gl/xMDQS571RR4v39H79', // Approved directions link, if available

  // Set the approved external appointment URL. Until then the booking button
  // stays disabled so visitors are not sent to an unrelated placeholder page.
  appointmentUrl: 'https://www.google.com',
  appointmentLabel: 'Existing Patients: Schedule Online',
  newPatientMessage: 'New patients: Please call the office to make an appointment.',
};
