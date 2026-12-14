const rmClient = require("../helpers/rmClient");

async function getAllProps() {
    return rmClient.getCollection("/properties");
}

async function getPropsInDmGroup() {
    return rmClient.getCollection("/Properties?filters=PropertyGroups.Name,eq,DM&fields=Name,PropertyID")
}

async function getAllPropIDs() {
    return rmClient.getCollection("/Properties?fields=Name,PropertyID");
}

async function deleteProp(propertyID) {
    try {
        return await rmClient.deleteOne(`/Properties/${propertyID}`);
    } catch (err) {
        console.log(err);
    }
}

module.exports = {
    getAllProps,
    getPropsInDmGroup,
    getAllPropIDs
}