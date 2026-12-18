// Simple data manager using browser localStorage (with sessionStorage / window.name fallback)
var DB_KEY = 'stayhunt_db_v1';
var SESSION_KEY = 'stayhunt_session_v1';
var SEED_VERSION = '2026_karsh_v1';
var tempDb = null;
var tempSession = null;

function copyData(data) {
    return JSON.parse(JSON.stringify(data));
}

function readWindowFallback() {
    try {
        if (typeof window.name === 'string' && window.name.indexOf('__STAYHUNT__:') === 0) {
            return JSON.parse(window.name.slice('__STAYHUNT__:'.length));
        }
    } catch (e) {
        // Ignore parse errors
    }
    return {};
}

function writeWindowFallback(patch) {
    try {
        var current = readWindowFallback();
        if (patch.hasOwnProperty('db')) current.db = patch.db;
        if (patch.hasOwnProperty('session')) current.session = patch.session;
        window.name = '__STAYHUNT__:' + JSON.stringify(current);
    } catch (e) {
        // Ignore window.name errors
    }
}

function buildFreshDb() {
    return copyData({
        seed_version: SEED_VERSION,
        users: window.STAYHUNT_SEED_DATA.users,
        amenities: window.STAYHUNT_SEED_DATA.amenities,
        properties: window.STAYHUNT_SEED_DATA.properties,
        interested: window.STAYHUNT_SEED_DATA.interested
    });
}

// Upgrade pre-existing localStorage seed accounts when credentials in data.js change
function migrateSeedData(db) {
    if (!db || typeof db !== 'object' || !Array.isArray(db.users)) {
        var fresh = buildFreshDb();
        saveDb(fresh);
        return fresh;
    }
    if (db.seed_version === SEED_VERSION) {
        return db;
    }

    var seedUsers = (window.STAYHUNT_SEED_DATA && window.STAYHUNT_SEED_DATA.users) || [];
    var legacyEmailsById = {
        1: 'student@stayhunt.com',
        2: 'admin@stayhunt.com'
    };

    for (var i = 0; i < seedUsers.length; i++) {
        var seedUser = seedUsers[i];
        var targetEmail = String(seedUser.email || '').toLowerCase();
        var legacyEmail = legacyEmailsById[seedUser.id] || '';
        var matchedIndex = -1;

        for (var j = 0; j < db.users.length; j++) {
            var existing = db.users[j];
            var existingEmail = String(existing.email || '').toLowerCase();
            if (existing.id === seedUser.id || existingEmail === targetEmail || (legacyEmail && existingEmail === legacyEmail)) {
                matchedIndex = j;
                break;
            }
        }

        if (matchedIndex !== -1) {
            db.users[matchedIndex].name = seedUser.name;
            db.users[matchedIndex].email = seedUser.email;
            db.users[matchedIndex].password = seedUser.password;
            db.users[matchedIndex].phone = seedUser.phone;
            db.users[matchedIndex].role = seedUser.role;
        } else {
            db.users.unshift(copyData(seedUser));
        }
    }

    db.seed_version = SEED_VERSION;
    saveDb(db);
    return db;
}

function getDb() {
    try {
        var saved = localStorage.getItem(DB_KEY);
        if (saved) {
            return migrateSeedData(JSON.parse(saved));
        }
    } catch (e) {
        // Use fallback if localStorage is blocked
    }

    if (!tempDb) {
        var fallback = readWindowFallback();
        if (fallback.db) {
            tempDb = migrateSeedData(fallback.db);
        } else {
            tempDb = buildFreshDb();
            saveDb(tempDb);
        }
    }
    return tempDb;
}

function saveDb(db) {
    tempDb = db;
    try {
        localStorage.setItem(DB_KEY, JSON.stringify(db));
        return;
    } catch (e) {
        // Fallback when localStorage is blocked
    }
    writeWindowFallback({ db: db });
}

function getSession() {
    try {
        var sessionSaved = sessionStorage.getItem(SESSION_KEY);
        if (sessionSaved) {
            return JSON.parse(sessionSaved);
        }
    } catch (e) {
        // Ignore storage errors
    }
    try {
        var saved = localStorage.getItem(SESSION_KEY);
        if (saved) {
            return JSON.parse(saved);
        }
    } catch (e) {
        // Ignore storage errors
    }
    var fallback = readWindowFallback();
    if (fallback.session) {
        return fallback.session;
    }
    return tempSession;
}

function saveSession(sessionObj, rememberMe) {
    tempSession = sessionObj;
    var usePersistent = rememberMe !== false;
    try {
        if (sessionObj === null) {
            localStorage.removeItem(SESSION_KEY);
            sessionStorage.removeItem(SESSION_KEY);
        } else if (usePersistent) {
            sessionStorage.removeItem(SESSION_KEY);
            localStorage.setItem(SESSION_KEY, JSON.stringify(sessionObj));
        } else {
            localStorage.removeItem(SESSION_KEY);
            sessionStorage.setItem(SESSION_KEY, JSON.stringify(sessionObj));
        }
        writeWindowFallback({ session: sessionObj });
        return;
    } catch (e) {
        // Ignore storage errors and persist in window.name fallback
    }
    writeWindowFallback({ session: sessionObj });
}

// Make sure every property has a valid jpg image path
function fixPropertyImage(imgPath, propId) {
    var fallback = 'images/properties/property-01-main.jpg';
    if (!imgPath || typeof imgPath !== 'string') {
        if (propId) {
            var num = propId < 10 ? '0' + propId : '' + propId;
            return 'images/properties/property-' + num + '-main.jpg';
        }
        return fallback;
    }

    var clean = imgPath.trim();
    if (clean.toLowerCase().indexOf('.svg') !== -1) {
        var pid = propId < 10 ? '0' + propId : '' + (propId || 1);
        return 'images/properties/property-' + pid + '-main.jpg';
    }
    return clean;
}

// Add amenity list, owner info, and shortlist status to a property object
function prepareProperty(prop, db, currentUserId) {
    var amenities = [];
    var idList = prop.amenityIds || [];
    for (var i = 0; i < idList.length; i++) {
        for (var j = 0; j < db.amenities.length; j++) {
            if (db.amenities[j].id === idList[i]) {
                amenities.push(db.amenities[j]);
                break;
            }
        }
    }

    var owner = null;
    for (var k = 0; k < db.users.length; k++) {
        if (db.users[k].id === prop.owner_id) {
            owner = db.users[k];
            break;
        }
    }

    var isInterested = false;
    if (currentUserId) {
        for (var m = 0; m < db.interested.length; m++) {
            if (db.interested[m].user_id === currentUserId && db.interested[m].property_id === prop.id) {
                isInterested = true;
                break;
            }
        }
    }

    var mainImg = fixPropertyImage(prop.image, prop.id);
    var gallery = (prop.gallery && prop.gallery.length > 0)
        ? prop.gallery
        : [{ image_url: mainImg, caption: 'Main Property Photo' }];

    var result = copyData(prop);
    result.image = mainImg;
    result.amenities = amenities;
    result.gallery = gallery;
    result.owner_name = owner ? owner.name : 'User';
    result.owner_email = owner ? owner.email : 'N/A';
    result.owner_phone = owner ? owner.phone : '';
    result.is_interested = isInterested;
    return result;
}

window.StayHuntStore = {
    init: function () {
        getDb();
    },

    resetDemoData: function () {
        var fresh = buildFreshDb();
        saveDb(fresh);
        saveSession(null);
        return fresh;
    },

    getCurrentUser: function () {
        var session = getSession();
        if (!session || !session.user_id) {
            return null;
        }
        var db = getDb();
        for (var i = 0; i < db.users.length; i++) {
            if (db.users[i].id === session.user_id) {
                return copyData(db.users[i]);
            }
        }
        saveSession(null);
        return null;
    },

    login: function (email, password, rememberMe) {
        var cleanEmail = String(email || '').trim().toLowerCase();
        var pass = String(password || '');
        if (!cleanEmail || !pass) {
            return { success: false, message: 'Please enter both your email address and password.' };
        }

        var db = getDb();
        for (var i = 0; i < db.users.length; i++) {
            var u = db.users[i];
            if (u.email.toLowerCase() === cleanEmail && u.password === pass) {
                saveSession({ user_id: u.id }, rememberMe);
                return { success: true, user: copyData(u) };
            }
        }
        return { success: false, message: 'Invalid email or password.' };
    },

    signup: function (data) {
        var errors = [];
        var name = String(data.name || '').trim();
        var email = String(data.email || '').trim().toLowerCase();
        var phone = String(data.phone || '').trim();
        var password = String(data.password || '');

        if (name.length < 2) {
            errors.push('Full name must be at least 2 characters long.');
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            errors.push('Please enter a valid email address.');
        }
        if (!/^[0-9]{10}$/.test(phone)) {
            errors.push('Please enter a valid 10-digit mobile number.');
        }
        if (password.length < 6) {
            errors.push('Password must be at least 6 characters long.');
        }

        var db = getDb();
        if (errors.length === 0) {
            for (var i = 0; i < db.users.length; i++) {
                if (db.users[i].email.toLowerCase() === email.toLowerCase()) {
                    errors.push('An account with this email address already exists. Please login instead.');
                    break;
                }
            }
        }

        if (errors.length > 0) {
            return { success: false, errors: errors };
        }

        var maxId = 0;
        for (var j = 0; j < db.users.length; j++) {
            if (db.users[j].id > maxId) {
                maxId = db.users[j].id;
            }
        }

        var newUser = {
            id: maxId + 1,
            name: name,
            email: email,
            password: password,
            phone: phone,
            role: 'user',
            created_at: new Date().toISOString()
        };

        db.users.push(newUser);
        saveDb(db);
        saveSession({ user_id: newUser.id });
        return { success: true, user: copyData(newUser) };
    },

    logout: function () {
        saveSession(null);
    },

    getAmenities: function () {
        return copyData(getDb().amenities);
    },

    getProperties: function (filters) {
        filters = filters || {};
        var db = getDb();
        var currentUser = this.getCurrentUser();
        var uid = currentUser ? currentUser.id : null;
        var list = [];

        for (var i = 0; i < db.properties.length; i++) {
            var p = db.properties[i];
            if (filters.status && filters.status !== 'all' && p.status !== filters.status) continue;
            if (filters.city && p.city !== filters.city) continue;
            if (filters.budget && Number(filters.budget) > 0 && Number(p.price) > Number(filters.budget)) continue;
            if (filters.gender && p.gender !== filters.gender) continue;
            if (filters.ownerId && p.owner_id !== Number(filters.ownerId)) continue;
            if (filters.excludeId && p.id === Number(filters.excludeId)) continue;
            list.push(p);
        }

        if (filters.sort === 'rating_desc') {
            list.sort(function (a, b) {
                return (Number(b.rating || 0) - Number(a.rating || 0)) || (a.id - b.id);
            });
        } else if (filters.sort === 'submitted_desc') {
            list.sort(function (a, b) {
                return (new Date(b.submitted_at || b.created_at) - new Date(a.submitted_at || a.created_at)) || (b.id - a.id);
            });
        } else {
            list.sort(function (a, b) { return a.id - b.id; });
        }

        if (filters.limit && Number(filters.limit) > 0) {
            list = list.slice(0, Number(filters.limit));
        }

        var output = [];
        for (var k = 0; k < list.length; k++) {
            output.push(prepareProperty(list[k], db, uid));
        }
        return output;
    },

    getPropertyById: function (id) {
        var db = getDb();
        var currentUser = this.getCurrentUser();
        var uid = currentUser ? currentUser.id : null;

        for (var i = 0; i < db.properties.length; i++) {
            if (db.properties[i].id === Number(id)) {
                return prepareProperty(db.properties[i], db, uid);
            }
        }
        return null;
    },

    getCityCounts: function () {
        var db = getDb();
        var counts = {};
        for (var i = 0; i < db.properties.length; i++) {
            var p = db.properties[i];
            if (p.status === 'approved') {
                counts[p.city] = (counts[p.city] || 0) + 1;
            }
        }
        return counts;
    },

    getShortlistedProperties: function (userId) {
        var db = getDb();
        var current = this.getCurrentUser();
        var uid = userId || (current ? current.id : null);
        if (!uid) return [];

        var results = [];
        for (var i = db.interested.length - 1; i >= 0; i--) {
            if (db.interested[i].user_id === Number(uid)) {
                var pid = db.interested[i].property_id;
                for (var j = 0; j < db.properties.length; j++) {
                    if (db.properties[j].id === pid && db.properties[j].status === 'approved') {
                        results.push(prepareProperty(db.properties[j], db, uid));
                        break;
                    }
                }
            }
        }
        return results;
    },

    toggleInterest: function (propertyId) {
        var currentUser = this.getCurrentUser();
        if (!currentUser) {
            return {
                success: false,
                require_login: true,
                message: 'Please login to save this property.'
            };
        }

        var pid = Number(propertyId);
        var db = getDb();
        var foundProp = false;
        for (var i = 0; i < db.properties.length; i++) {
            if (db.properties[i].id === pid) {
                foundProp = true;
                break;
            }
        }
        if (!foundProp) {
            return { success: false, message: 'Property not found.' };
        }

        var existingIndex = -1;
        for (var j = 0; j < db.interested.length; j++) {
            if (db.interested[j].user_id === currentUser.id && db.interested[j].property_id === pid) {
                existingIndex = j;
                break;
            }
        }

        if (existingIndex >= 0) {
            db.interested.splice(existingIndex, 1);
            saveDb(db);
            return {
                success: true,
                interested: false,
                action: 'removed',
                message: 'Property removed from your interested list.'
            };
        }

        db.interested.push({
            user_id: currentUser.id,
            property_id: pid,
            created_at: new Date().toISOString()
        });
        saveDb(db);
        return {
            success: true,
            interested: true,
            action: 'added',
            message: 'Property added to your interested list!'
        };
    },

    addProperty: function (data) {
        var currentUser = this.getCurrentUser();
        if (!currentUser) {
            return { success: false, errors: ['Please login first.'] };
        }

        var errors = [];
        var name = String(data.name || '').trim();
        var city = String(data.city || '').trim();
        var address = String(data.address || '').trim();
        var price = Number(data.price);
        var gender = String(data.gender || '').trim();
        var description = String(data.description || '').trim();
        var image = String(data.image || '').trim() || 'images/properties/property-01-main.jpg';

        if (name.length < 3) errors.push('Property name is required and must be at least 3 characters.');
        if (!city) errors.push('Please select a valid city.');
        if (address.length < 5) errors.push('Full address/locality is required (at least 5 characters).');
        if (!price || price <= 0) errors.push('Please enter a valid monthly rent in INR greater than 0.');
        if (gender !== 'Male' && gender !== 'Female' && gender !== 'Unisex') {
            errors.push('Please select an accommodation type (Male, Female, or Unisex).');
        }
        if (description.length < 10) errors.push('Description must be at least 10 characters detailing rooms and facilities.');

        if (errors.length > 0) {
            return { success: false, errors: errors };
        }

        var db = getDb();
        var maxId = 0;
        for (var i = 0; i < db.properties.length; i++) {
            if (db.properties[i].id > maxId) {
                maxId = db.properties[i].id;
            }
        }

        var now = new Date().toISOString();
        var amenityIds = [];
        if (Array.isArray(data.amenityIds)) {
            for (var j = 0; j < data.amenityIds.length; j++) {
                amenityIds.push(Number(data.amenityIds[j]));
            }
        }

        var newProp = {
            id: maxId + 1,
            owner_id: currentUser.id,
            name: name,
            city: city,
            address: address,
            price: price,
            gender: gender,
            rating: null,
            description: description,
            image: image,
            status: 'pending',
            submitted_at: now,
            created_at: now,
            amenityIds: amenityIds,
            gallery: [{ image_url: image, caption: 'Main Property Photo' }]
        };

        db.properties.push(newProp);
        saveDb(db);
        return { success: true, property: prepareProperty(newProp, db, currentUser.id) };
    },

    updatePropertyStatus: function (propertyId, newStatus) {
        if (newStatus !== 'approved' && newStatus !== 'rejected' && newStatus !== 'pending') {
            return { success: false, message: 'Invalid status.' };
        }
        var db = getDb();
        for (var i = 0; i < db.properties.length; i++) {
            if (db.properties[i].id === Number(propertyId)) {
                db.properties[i].status = newStatus;
                saveDb(db);
                return { success: true, property: db.properties[i] };
            }
        }
        return { success: false, message: 'Property not found.' };
    },

    getUsers: function (options) {
        options = options || {};
        var role = options.role || 'all';
        var query = String(options.query || '').trim().toLowerCase();
        var db = getDb();
        var list = [];

        for (var i = 0; i < db.users.length; i++) {
            var u = db.users[i];
            if (role !== 'all' && u.role !== role) continue;

            if (query) {
                var matches = u.name.toLowerCase().indexOf(query) !== -1 ||
                              u.email.toLowerCase().indexOf(query) !== -1 ||
                              String(u.phone).toLowerCase().indexOf(query) !== -1;
                if (!matches) continue;
            }

            var propCount = 0;
            for (var j = 0; j < db.properties.length; j++) {
                if (db.properties[j].owner_id === u.id) propCount++;
            }

            var shortCount = 0;
            for (var k = 0; k < db.interested.length; k++) {
                if (db.interested[k].user_id === u.id) shortCount++;
            }

            var userCopy = copyData(u);
            userCopy.properties_count = propCount;
            userCopy.shortlist_count = shortCount;
            list.push(userCopy);
        }
        return list;
    },

    deleteUser: function (targetUserId) {
        var currentUser = this.getCurrentUser();
        var tid = Number(targetUserId);
        if (!currentUser || currentUser.role !== 'admin') {
            return { success: false, error: 'admin_required' };
        }
        if (tid === currentUser.id) {
            return { success: false, error: 'cannot_delete_self' };
        }

        var db = getDb();
        var target = null;
        for (var i = 0; i < db.users.length; i++) {
            if (db.users[i].id === tid) {
                target = db.users[i];
                break;
            }
        }
        if (!target) return { success: false, error: 'user_not_found' };
        if (target.role === 'admin') return { success: false, error: 'cannot_delete_admin' };

        var ownedIds = [];
        var remainingProps = [];
        for (var j = 0; j < db.properties.length; j++) {
            if (db.properties[j].owner_id === tid) {
                ownedIds.push(db.properties[j].id);
            } else {
                remainingProps.push(db.properties[j]);
            }
        }

        var remainingInterests = [];
        for (var k = 0; k < db.interested.length; k++) {
            var item = db.interested[k];
            if (item.user_id !== tid && ownedIds.indexOf(item.property_id) === -1) {
                remainingInterests.push(item);
            }
        }

        var remainingUsers = [];
        for (var m = 0; m < db.users.length; m++) {
            if (db.users[m].id !== tid) {
                remainingUsers.push(db.users[m]);
            }
        }

        db.properties = remainingProps;
        db.interested = remainingInterests;
        db.users = remainingUsers;
        saveDb(db);

        return { success: true, name: target.name };
    },

    getStats: function () {
        var db = getDb();
        var students = 0;
        var admins = 0;
        for (var i = 0; i < db.users.length; i++) {
            if (db.users[i].role === 'admin') admins++;
            else students++;
        }

        var pending = 0;
        var approved = 0;
        var rejected = 0;
        for (var j = 0; j < db.properties.length; j++) {
            if (db.properties[j].status === 'pending') pending++;
            else if (db.properties[j].status === 'approved') approved++;
            else if (db.properties[j].status === 'rejected') rejected++;
        }

        return {
            usersCount: db.users.length,
            studentCount: students,
            adminCount: admins,
            totalProperties: db.properties.length,
            pendingCount: pending,
            approvedCount: approved,
            rejectedCount: rejected
        };
    }
};

window.StayHuntStore.init();
