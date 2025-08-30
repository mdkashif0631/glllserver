// meta/metaInjector.js
import fs from 'fs';
import path from 'path';
import Property from '../models/Property.js'; // Adjust path if needed

const injectMetaTags = async (req, res, next) => {
  const projectName = req.params.Project_Name;

  try {
    const property = await Property.findOne({ Project_Name: projectName });

    const filePath = path.resolve('public', 'index.html');

    fs.readFile(filePath, 'utf8', (err, htmlData) => {
      if (err) {
        console.error('Error reading index.html:', err);
        return res.status(500).send('Server error');
      }

      if (!property) {
        return res.status(404).send('Property not found');
      }

      const metaTitle = `${property.Project_Name} | ${property.Location || 'Real Estate'}`;
      const metaDescription = property.Description || 'Explore this amazing property';
      const metaImage = property.Main_Image || '/default-image.jpg';
      const metaUrl = `https://realty-korner.vercel.app/projects/${projectName}`;

      const updatedHtml = htmlData
        .replace(/__META_TITLE__/g, metaTitle)
        .replace(/__META_DESCRIPTION__/g, metaDescription)
        .replace(/__META_IMAGE__/g, metaImage)
        .replace(/__META_URL__/g, metaUrl);

      res.send(updatedHtml);
    });
  } catch (error) {
    console.error('Meta injection failed:', error);
    res.status(500).send('Server error');
  }
};

export default injectMetaTags;
