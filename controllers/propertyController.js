import Property from '../models/Property.js';
import CommercialProperty from '../models/CommercialProperty.js';
import PlotProperty from '../models/PlotProperty.js';
import { uploadToCloudinary } from '../utils/uploadToCloudinary.js';


// ------------------- Residential -------------------
export const addProperty = async (req, res) => {
  try {
    const formData = req.body;
    const files = req.files;

    const tagsArray = Array.isArray(formData.Project_tag)
      ? formData.Project_tag
      : typeof formData.Project_tag === 'string'
        ? [formData.Project_tag]
        : [];

    const uploadedImages = {};
    for (const field in files) {
      if (files[field][0]) {
        const cloudUrl = await uploadToCloudinary(files[field][0].path, 'projects');
        uploadedImages[field] = cloudUrl;
      }
    }

    const property = new Property({
      Project_type: formData.Project_type,
      Project_category: formData.Project_category,
      Project_status: formData.Project_status,
      Project_tag: tagsArray,
      Id: formData.Id,
      Project_File_Name: formData.Project_File_Name,
      Project_Name: formData.Project_Name,
      Developer_Name: formData.Developer_Name,
      Developer_Logo: uploadedImages.Developer_Logo || '',
      Description: formData.Description,
      Developer_Rera_No: formData.Developer_Rera_No,

      State: formData.State,
      City: formData.City,
      Location: formData.Location,
      Localities: formData.Localities,
      Pin_Code: formData.Pin_Code,

      Beds_bhk: formData.Beds_bhk,
      Additional_Room: formData.Additional_Room,
      Super_Area_bhk: formData.Super_Area_bhk,
      Carpet_Area_bhk: formData.Carpet_Area_bhk,
      Built_Up_Area_bhk: formData.Built_Up_Area_bhk,
      Price_per_sq_bhk: formData.Price_per_sq_bhk,
      Total_Price_bhk: formData.Total_Price_bhk,
      Floor_Plan_bhk: uploadedImages.Floor_Plan_bhk || '',

      Beds_bhk1: formData.Beds_bhk1,
      Additional_Room1: formData.Additional_Room1,
      Super_Area_bhk1: formData.Super_Area_bhk1,
      Carpet_Area_bhk1: formData.Carpet_Area_bhk1,
      Built_Up_Area_bhk1: formData.Built_Up_Area_bhk1,
      Price_per_sq_bhk1: formData.Price_per_sq_bhk1,
      Total_Price_bhk1: formData.Total_Price_bhk1,
      Floor_Plan_bhk1: uploadedImages.Floor_Plan_bhk1 || '',

      Beds_bhk2: formData.Beds_bhk2,
      Additional_Room2: formData.Additional_Room2,
      Super_Area_bhk2: formData.Super_Area_bhk2,
      Carpet_Area_bhk2: formData.Carpet_Area_bhk2,
      Built_Up_Area_bhk2: formData.Built_Up_Area_bhk2,
      Price_per_sq_bhk2: formData.Price_per_sq_bhk2,
      Total_Price_bhk2: formData.Total_Price_bhk2,
      Floor_Plan_bhk2: uploadedImages.Floor_Plan_bhk2 || '',

      Beds_bhk3: formData.Beds_bhk3,
      Additional_Room3: formData.Additional_Room3,
      Super_Area_bhk3: formData.Super_Area_bhk3,
      Carpet_Area_bhk3: formData.Carpet_Area_bhk3,
      Built_Up_Area_bhk3: formData.Built_Up_Area_bhk3,
      Price_per_sq_bhk3: formData.Price_per_sq_bhk3,
      Total_Price_bhk3: formData.Total_Price_bhk3,
      Floor_Plan_bhk3: uploadedImages.Floor_Plan_bhk3 || '',
      
      Beds_bhk4: formData.Beds_bhk4,
      Additional_Room4: formData.Additional_Room4,
      Super_Area_bhk4: formData.Super_Area_bhk4,
      Built_Up_Area_bhk4: formData.Built_Up_Area_bhk4,
      Carpet_Area_bhk4: formData.Carpet_Area_bhk4,
      Price_per_sq_bhk4: formData.Price_per_sq_bhk4,
      Total_Price_bhk4: formData.Total_Price_bhk4,
      Floor_Plan_bhk4: uploadedImages.Floor_Plan_bhk4 || '',


      Beds_bhk5: formData.Beds_bhk5,
      Additional_Room5: formData.Additional_Room5,
      Super_Area_bhk5: formData.Super_Area_bhk5,
      Carpet_Area_bhk5: formData.Carpet_Area_bhk5,
      Built_Up_Area_bhk5: formData.Built_Up_Area_bhk5,
      Price_per_sq_bhk5: formData.Price_per_sq_bhk5,
      Total_Price_bhk5: formData.Total_Price_bhk5,
      Floor_Plan_bhk5: uploadedImages.Floor_Plan_bhk5 || '',

      Beds_bhk6: formData.Beds_bhk6,
      Additional_Room6: formData.Additional_Room6,
      Super_Area_bhk6: formData.Super_Area_bhk6,
      Carpet_Area_bhk6: formData.Carpet_Area_bhk6,
      Built_Up_Area_bhk6: formData.Built_Up_Area_bhk6,
      Price_per_sq_bhk6: formData.Price_per_sq_bhk6,
      Total_Price_bhk6: formData.Total_Price_bhk6,
      Floor_Plan_bhk6: uploadedImages.Floor_Plan_bhk6 || '',
      
      Beds_bhk7: formData.Beds_bhk7,
      Additional_Room7: formData.Additional_Room7,
      Super_Area_bhk7: formData.Super_Area_bhk7,
      Carpet_Area_bhk7: formData.Carpet_Area_bhk7,
      Built_Up_Area_bhk7: formData.Built_Up_Area_bhk7,
      Price_per_sq_bhk7: formData.Price_per_sq_bhk7,
      Total_Price_bhk7: formData.Total_Price_bhk7,
      Floor_Plan_bhk7: uploadedImages.Floor_Plan_bhk7 || '',
      
      Beds_bhk8: formData.Beds_bhk8,
      Additional_Room8: formData.Additional_Room8,
      Super_Area_bhk8: formData.Super_Area_bhk8,
      Carpet_Area_bhk8: formData.Carpet_Area_bhk8,
      Built_Up_Area_bhk8: formData.Built_Up_Area_bhk8,
      Price_per_sq_bhk8: formData.Price_per_sq_bhk8,
      Total_Price_bhk8: formData.Total_Price_bhk8,
      Floor_Plan_bhk8: uploadedImages.Floor_Plan_bhk8 || '',

      Penthouse: formData.Penthouse,
      Super_Area_Penthouse: formData.Super_Area_Penthouse,
      Carpet_Area_Penthouse: formData.Carpet_Area_Penthouse,
      Built_Up_Area_Penthouse: formData.Built_Up_Area_Penthouse,
      Price_per_sq_Penthouse: formData.Price_per_sq_Penthouse,
      Total_Price_Penthouse: formData.Total_Price_Penthouse,
      Floor_Plan_Penthouse: files.Floor_Plan_Penthouse?.[0]?.filename || '',
      Floor_Plan_Penthouse: uploadedImages.Floor_Plan_Penthouse || '',


      Master_Plan: uploadedImages.Master_Plan || '',
      Location_Map: uploadedImages.Location_Map || '',
      Google_Map: uploadedImages.Google_Map || '',
      End_price: formData.End_price,
      Start_price: formData.Start_price,

      Image: uploadedImages.Image || '',
      Image01: uploadedImages.Image01 || '',
      Image02: uploadedImages.Image02 || '',
      Image03: uploadedImages.Image03 || '',
      Image04: uploadedImages.Image04 || '',
      Main_Image: uploadedImages.Main_Image || '',

      Built: formData.Built,
      Garages: formData.Garages,
      Mode: formData.Mode,
      Possession: formData.Possession,
      Number_of_unit: formData.Number_of_unit,

      Security: formData.Security,
      Link: formData.Link,
      Amenities: JSON.parse(formData.Amenities || '[]')
      // Amenities: groupAmenitiesByCategory(JSON.parse(formData.Amenities || '[]'))
    });

    await property.save();
    res.status(201).json({ message: 'Property added successfully' });
  } catch (err) {
    console.error('Upload error:', err);
    res.status(500).json({ error: 'Failed to add property' });
  }
};

export const getAllProperties = async (req, res) => {
  try {
    const properties = await Property.find();
    res.json(properties);
  } catch (err) {
    console.error("Error fetching properties:", err);
    res.status(500).json({ error: 'Failed to fetch properties' });
  }
};

export const getPropertyByFileName = async (req, res) => {
  try {
    const property = await Property.findOne({ Project_Name: req.params.projectName });
    if (!property) return res.status(404).json({ message: 'Project not found' });
    res.json(property);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch property' });
  }
};

// ------------------- Commercial -------------------
export const addCommercialProperty = async (req, res) => {
  try {
    const formData = req.body;
    const files = req.files;

    const tagsArray = Array.isArray(formData.Project_tag)
      ? formData.Project_tag
      : typeof formData.Project_tag === 'string'
        ? [formData.Project_tag]
        : [];

    const uploadedImages = {};
    for (const field in files) {
      if (files[field][0]) {
        const cloudUrl = await uploadToCloudinary(files[field][0].path, 'commercial');
        uploadedImages[field] = cloudUrl;
      }
    }
    const commercial = new CommercialProperty({
      Id: formData.Id,
      Project_type: formData.Project_type,
      Project_category: formData.Project_category,
      Project_status: formData.Project_status,
      Project_tag: tagsArray,
      Project_File_Name: formData.Project_File_Name,
      Project_Name: formData.Project_Name,
      Developer_Name: formData.Developer_Name,
      Developer_Logo: uploadedImage.Developer_Logo || '',
      Description: formData.Description,
      Developer_Rera_No: formData.Developer_Rera_No,
      State: formData.State,
      City: formData.City,
      Location: formData.Location,
      Localities: formData.Localities,
      Pin_Code: formData.Pin_Code,
      Meeting_Room: formData.Meeting_Room,
      Cabins: formData.Cabins,
      Work_Station: formData.Work_Station,
      No_Seat_WS: formData.No_Seat_WS,
      Private_Pantry: formData.Private_Pantry,
      Wash_Rooms: formData.Wash_Rooms,
      Super_Area_Commercial: formData.Super_Area_Commercial,
      Carpet_Area_Commercial: formData.Carpet_Area_Commercial,
      Built_Up_Area_Commercial: formData.Built_Up_Area_Commercial,
      Price_per_sq_Commercial: formData.Price_per_sq_Commercial,
      Total_Price_Commercial: formData.Total_Price_Commercial,
      Floor_Plan_Commercial: uploadedImage.Floor_Plan_Commercial || '',
      Master_Plan: uploadedImages.Master_Plan || '',
      Location_Map: uploadedImages.Location_Map || '',
      Google_Map: uploadedImages.Google_Map || '',
      End_price: formData.End_price,
      Start_price: formData.Start_price,
      Image: uploadedImages.Image || '',
      Image01: uploadedImages.Image01 || '',
      Image02: uploadedImages.Image02 || '',
      Image03: uploadedImages.Image03 || '',
      Image04: uploadedImages.Image04 || '',
      Main_Image: uploadedImages.Main_Image || '',
      Built: formData.Built,
      Garages: formData.Garages,
      Mode: formData.Mode,
      Possession: formData.Possession,
      Number_of_unit: formData.Number_of_unit,
      Security: formData.Security,
      Link: formData.Link,
      Amenities: JSON.parse(formData.Amenities || '[]')
      // if sent as JSON string
    });

    await commercial.save();
    res.status(201).json({ message: 'Commercial property added successfully' });
  } catch (err) {
    console.error('Commercial Upload error:', err);
    res.status(500).json({ error: 'Failed to add commercial property' });
  }
};

export const getAllCommercialProperties = async (req, res) => {
  try {
    const properties = await CommercialProperty.find();
    res.json(properties);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch commercial properties' });
  }
};

export const getCommercialPropertyByFileName = async (req, res) => {
  try {
    const properties = await CommercialProperty.findOne({ Project_Name: req.params.projectName });
    if (!properties) return res.status(404).json({ message: 'Project not found' });
    res.json(properties);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch property' });
  }
};

// ------------------- Plot -------------------
export const addPlotProperty = async (req, res) => {
  try {
    const formData = req.body;
    const files = req.files;

    const tagsArray = Array.isArray(formData.Project_tag)
  ? formData.Project_tag
  : typeof formData.Project_tag === 'string'
  ? [formData.Project_tag]
  : [];
    
    const uploadedImages = {};
    for (const field in files) {
      if (files[field][0]) {
        const cloudUrl = await uploadToCloudinary(files[field][0].path, 'projects');
        uploadedImages[field] = cloudUrl;
      }
    }

    const plot = new PlotProperty({
      Id: formData.Id,
      Project_type: formData.Project_type,
      Project_category: formData.Project_category,
      Project_status: formData.Project_status,
      Project_tag: tagsArray,
      Project_File_Name: formData.Project_File_Name,
      Project_Name: formData.Project_Name,
      Developer_Name: formData.Developer_Name,
      Developer_Logo: uploadedImages.Developer_Logo || '',
      Description: formData.Description,
      Developer_Rera_No: formData.Developer_Rera_No,
      State: formData.State,
      City: formData.City,
      Location: formData.Location,
      Localities: formData.Localities,
      Pin_Code: formData.Pin_Code,
      Super_Area_Plot: formData.Super_Area_Plot,
      Price_per_sq_Plot: formData.Price_per_sq_Plot,
      Total_Price_Plot: formData.Total_Price_Plot,
      Floor_Plan_Plot: uploadedImages.Floor_Plan_Plot || '',
      Master_Plan: uploadedImages.Master_Plan || '',
      Location_Map: uploadedImages.Location_Map || '',
      Google_Map: uploadedImages.Google_Map || '',
      End_price: formData.End_price,
      Start_price: formData.Start_price,
      Image: uploadedImages.Image || '',
      Image01: uploadedImages.Image01 || '',
      Image02: uploadedImages.Image02 || '',
      Image03: uploadedImages.Image03 || '',
      Image04: uploadedImages.Image04 || '',
      Main_Image: uploadedImages.Main_Image || '',
      Built: formData.Built,
      Garages: formData.Garages,
      Mode: formData.Mode,
      Possession: formData.Possession,
      Number_of_unit: formData.Number_of_unit,
      Security: formData.Security,
      Link: formData.Link,
      Amenities: JSON.parse(formData.Amenities || '[]')
    });

    await plot.save();
    res.status(201).json({ message: 'Plot property added successfully' });
  } catch (err) {
    console.error('Plot Upload error:', err);
    res.status(500).json({ error: 'Failed to add plot property' });
  }
};

export const getAllPlotProperties = async (req, res) => {
  try {
    const plots = await PlotProperty.find();
    res.json(plots);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch plot properties' });
  }
};