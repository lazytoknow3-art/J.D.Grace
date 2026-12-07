import Settings from '../models/Settings.js';

/**
 * GET /api/settings
 * Public — return site settings.
 */
export const getSettings = async (req, res) => {
  try {
    const settings = await Settings.getSingleton();
    return res.status(200).json({
      success: true,
      settings,
    });
  } catch (err) {
    console.error('getSettings error:', err);
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch settings',
    });
  }
};

/**
 * PUT /api/settings
 * Admin only — update site settings.
 */
export const updateSettings = async (req, res) => {
  try {
    const { whatsappNumber, phoneNumber, gmail, businessName, logo } = req.body;

    let settings = await Settings.getSingleton();

    if (whatsappNumber !== undefined) settings.whatsappNumber = whatsappNumber;
    if (phoneNumber !== undefined) settings.phoneNumber = phoneNumber;
    if (gmail !== undefined) settings.gmail = gmail;
    if (businessName !== undefined) settings.businessName = businessName;
    if (logo !== undefined) settings.logo = logo;

    await settings.save();

    return res.status(200).json({
      success: true,
      settings,
    });
  } catch (err) {
    console.error('updateSettings error:', err);
    return res.status(500).json({
      success: false,
      message: 'Failed to update settings',
    });
  }
};
