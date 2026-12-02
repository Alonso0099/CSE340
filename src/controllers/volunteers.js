import { addVolunteer, removeVolunteer } from '../models/volunteers.js';

const processVolunteer = async (req, res) => {
    const projectId = req.params.id;
    const userId = req.session.user.user_id;

    try {
        await addVolunteer(userId, projectId);
        req.flash('success', 'You are now volunteering for this project!');
    } catch (error) {
        console.error('Error adding volunteer:', error);
        req.flash('error', 'There was an error signing you up. Please try again.');
    }

    res.redirect(`/project/${projectId}`);
};

const processRemoveVolunteer = async (req, res) => {
    const projectId = req.params.id;
    const userId = req.session.user.user_id;

    try {
        await removeVolunteer(userId, projectId);
        req.flash('success', 'You have been removed as a volunteer.');
    } catch (error) {
        console.error('Error removing volunteer:', error);
        req.flash('error', 'There was an error removing you. Please try again.');
    }

    // Go back to the page the user came from (project page or dashboard)
    res.redirect(req.get('Referrer') || '/dashboard');
};

export { processVolunteer, processRemoveVolunteer };