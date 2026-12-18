// Common helper functions for navbar, footer, cards, and notifications

function escapeHtml(text) {
    var div = document.createElement('div');
    div.textContent = text == null ? '' : String(text);
    return div.innerHTML;
}

function formatCurrency(amount) {
    return Number(amount || 0).toLocaleString('en-IN');
}

function formatDate(dateText, withTime) {
    if (!dateText) return 'N/A';
    var d = new Date(dateText);
    if (isNaN(d.getTime())) return 'N/A';
    var options = { month: 'short', day: '2-digit', year: 'numeric' };
    if (withTime) {
        options.hour = '2-digit';
        options.minute = '2-digit';
    }
    return d.toLocaleDateString('en-US', options);
}

function getQueryParams() {
    return new URLSearchParams(window.location.search);
}

function showStayhuntToast(message, type) {
    type = type || 'info';
    var toastEl = document.getElementById('stayhuntToast');
    var toastMsgEl = document.getElementById('stayhuntToastMessage');
    var toastIconEl = document.getElementById('stayhuntToastIcon');
    if (!toastEl || !toastMsgEl) return;

    toastEl.classList.remove('bg-success', 'bg-danger', 'bg-warning', 'bg-primary', 'bg-dark', 'text-dark', 'text-white');
    toastEl.classList.add('text-white');

    if (type === 'success') {
        toastEl.classList.add('bg-success');
        if (toastIconEl) toastIconEl.className = 'bi bi-check-circle-fill fs-5';
    } else if (type === 'danger') {
        toastEl.classList.add('bg-danger');
        if (toastIconEl) toastIconEl.className = 'bi bi-exclamation-octagon-fill fs-5';
    } else if (type === 'warning') {
        toastEl.classList.remove('text-white');
        toastEl.classList.add('bg-warning', 'text-dark');
        if (toastIconEl) toastIconEl.className = 'bi bi-exclamation-triangle-fill fs-5';
    } else {
        toastEl.classList.add('bg-primary');
        if (toastIconEl) toastIconEl.className = 'bi bi-info-circle-fill fs-5';
    }

    toastMsgEl.textContent = message;
    if (window.bootstrap && window.bootstrap.Toast) {
        var toast = new window.bootstrap.Toast(toastEl, { delay: 4000 });
        toast.show();
    }
}

function renderNavbar(activePage) {
    activePage = activePage || '';
    var mount = document.getElementById('navbar-mount');
    if (!mount) return;

    var user = window.StayHuntStore.getCurrentUser();
    var isHome = (activePage === 'index.html');
    var navClasses = isHome
        ? 'navbar navbar-expand-lg navbar-dark navbar-hero-overlay py-3'
        : 'navbar navbar-expand-lg navbar-dark border-bottom sticky-top py-2';

    var authHtml = '';
    if (user) {
        var initial = escapeHtml((user.name || 'U').charAt(0).toUpperCase());
        var roleBadge = user.role === 'admin'
            ? '<span class="badge bg-danger-subtle text-danger border border-danger-subtle rounded-pill mt-1" style="font-size: 10px;"><i class="bi bi-shield-lock me-1"></i> Administrator</span>'
            : '<span class="badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill mt-1" style="font-size: 10px;"><i class="bi bi-mortarboard me-1"></i> Student</span>';
        var adminLink = user.role === 'admin'
            ? '<li><hr class="dropdown-divider my-1"></li><li><a class="dropdown-item py-2 d-flex align-items-center gap-2 text-danger fw-semibold" href="admin/index.html"><i class="bi bi-speedometer2 text-danger"></i> Admin Panel</a></li>'
            : '';

        authHtml = '' +
            '<a href="add-property.html" class="btn btn-outline-primary btn-sm px-3 rounded-pill d-flex align-items-center justify-content-center gap-1 ' + (activePage === 'add-property.html' ? 'active' : '') + '">' +
                '<i class="bi bi-plus-circle"></i> List PG' +
            '</a>' +
            '<div class="dropdown">' +
                '<button class="btn btn-light border btn-sm px-3 py-1 rounded-pill dropdown-toggle d-flex align-items-center gap-2 shadow-xs w-100 justify-content-between justify-content-lg-start" type="button" id="stayhuntUserDropdown" data-bs-toggle="dropdown" aria-expanded="false">' +
                    '<span class="d-inline-flex align-items-center justify-content-center bg-primary text-white rounded-circle fw-bold" style="width: 26px; height: 26px; font-size: 12px;">' + initial + '</span>' +
                    '<span class="fw-semibold text-dark small text-truncate" style="max-width: 130px;">' + escapeHtml(user.name) + '</span>' +
                '</button>' +
                '<ul class="dropdown-menu dropdown-menu-end shadow-sm border-0 mt-2 py-2" aria-labelledby="stayhuntUserDropdown" style="min-width: 230px;">' +
                    '<li class="px-3 py-2 border-bottom mb-1 bg-light rounded-top">' +
                        '<div class="fw-bold small text-dark text-truncate">' + escapeHtml(user.name) + '</div>' +
                        '<div class="text-muted text-truncate" style="font-size: 11px;">' + escapeHtml(user.email) + '</div>' +
                        roleBadge +
                    '</li>' +
                    '<li><a class="dropdown-item py-2 d-flex align-items-center gap-2 ' + (activePage === 'profile.html' ? 'active' : '') + '" href="profile.html"><i class="bi bi-person text-primary"></i> Profile</a></li>' +
                    '<li><a class="dropdown-item py-2 d-flex align-items-center gap-2 ' + (activePage === 'my-properties.html' ? 'active' : '') + '" href="my-properties.html"><i class="bi bi-building-check text-success"></i> My Properties</a></li>' +
                    '<li><a class="dropdown-item py-2 d-flex align-items-center gap-2 ' + (activePage === 'add-property.html' ? 'active' : '') + '" href="add-property.html"><i class="bi bi-plus-circle text-primary"></i> List a Property</a></li>' +
                    '<li><a class="dropdown-item py-2 d-flex align-items-center gap-2 ' + (activePage === 'interested.html' ? 'active' : '') + '" href="interested.html"><i class="bi bi-heart text-danger"></i> My Shortlist</a></li>' +
                    adminLink +
                    '<li><hr class="dropdown-divider my-1"></li>' +
                    '<li><button type="button" class="dropdown-item py-2 d-flex align-items-center gap-2 text-secondary" data-action="logout"><i class="bi bi-box-arrow-right"></i> Logout</button></li>' +
                '</ul>' +
            '</div>';
    } else {
        authHtml = '' +
            '<a href="properties.html" class="btn btn-outline-primary btn-sm px-3 rounded-pill"><i class="bi bi-compass me-1"></i> Explore PGs</a>' +
            '<a href="login.html" class="btn btn-primary btn-sm px-3 rounded-pill"><i class="bi bi-box-arrow-in-right me-1"></i> Login</a>' +
            '<a href="signup.html" class="btn btn-outline-secondary btn-sm px-3 rounded-pill"><i class="bi bi-person-plus me-1"></i> Sign Up</a>';
    }

    mount.innerHTML = '' +
        '<nav class="' + navClasses + '">' +
            '<div class="container">' +
                '<a class="navbar-brand d-flex align-items-center py-1" href="index.html">' +
                    '<img src="images/logo/logo-white.svg" alt="StayHunt" height="44" class="d-inline-block">' +
                '</a>' +
                '<button class="navbar-toggler border-0 shadow-none px-2" type="button" data-bs-toggle="collapse" data-bs-target="#stayhuntNavbar" aria-controls="stayhuntNavbar" aria-expanded="false" aria-label="Toggle navigation">' +
                    '<span class="navbar-toggler-icon"></span>' +
                '</button>' +
                '<div class="collapse navbar-collapse" id="stayhuntNavbar">' +
                    '<ul class="navbar-nav me-auto mb-2 mb-lg-0 ms-lg-3 gap-lg-1">' +
                        '<li class="nav-item"><a class="nav-link ' + (activePage === 'index.html' ? 'active' : '') + '" href="index.html"><i class="bi bi-house-door me-1"></i> Home</a></li>' +
                        '<li class="nav-item"><a class="nav-link ' + (activePage === 'properties.html' ? 'active' : '') + '" href="properties.html"><i class="bi bi-buildings me-1"></i> Properties</a></li>' +
                        '<li class="nav-item"><a class="nav-link ' + (activePage === 'interested.html' ? 'active' : '') + '" href="interested.html"><i class="bi bi-heart me-1 text-danger"></i> Interested</a></li>' +
                    '</ul>' +
                    '<div class="d-flex flex-column flex-lg-row align-items-stretch align-items-lg-center gap-2 pt-2 pt-lg-0 border-top border-lg-0">' +
                        authHtml +
                    '</div>' +
                '</div>' +
            '</div>' +
        '</nav>';
}

function renderAdminNavbar(activePage) {
    activePage = activePage || '';
    var mount = document.getElementById('admin-navbar-mount');
    if (!mount) return;
    var user = window.StayHuntStore.getCurrentUser();
    var adminName = user ? user.name : 'Admin';

    mount.innerHTML = '' +
        '<nav class="navbar navbar-expand-lg navbar-dark sticky-top py-2 shadow-sm border-bottom" style="background-color: #070D18;">' +
            '<div class="container-fluid px-lg-4">' +
                '<a class="navbar-brand d-flex align-items-center gap-2" href="index.html">' +
                    '<img src="../images/logo/logo-white.svg" alt="StayHunt" height="36">' +
                    '<span class="badge bg-danger text-uppercase px-2 py-1 rounded-pill" style="font-size: 10px; letter-spacing: 0.5px;">' +
                        '<i class="bi bi-shield-lock me-1"></i>Admin Portal' +
                    '</span>' +
                '</a>' +
                '<button class="navbar-toggler border-0 shadow-none px-2" type="button" data-bs-toggle="collapse" data-bs-target="#adminNavbar" aria-controls="adminNavbar" aria-expanded="false" aria-label="Toggle navigation">' +
                    '<span class="navbar-toggler-icon"></span>' +
                '</button>' +
                '<div class="collapse navbar-collapse" id="adminNavbar">' +
                    '<ul class="navbar-nav me-auto mb-2 mb-lg-0 ms-lg-3 gap-lg-1">' +
                        '<li class="nav-item"><a class="nav-link ' + (activePage === 'index.html' ? 'active text-white fw-bold' : 'text-white-50') + '" href="index.html"><i class="bi bi-speedometer2 me-1"></i> Dashboard</a></li>' +
                        '<li class="nav-item"><a class="nav-link ' + (activePage === 'properties.html' ? 'active text-white fw-bold' : 'text-white-50') + '" href="properties.html"><i class="bi bi-buildings me-1"></i> Accommodations</a></li>' +
                        '<li class="nav-item"><a class="nav-link ' + (activePage === 'users.html' ? 'active text-white fw-bold' : 'text-white-50') + '" href="users.html"><i class="bi bi-people me-1"></i> Users Directory</a></li>' +
                    '</ul>' +
                    '<div class="d-flex flex-column flex-lg-row align-items-stretch align-items-lg-center gap-2 pt-2 pt-lg-0 border-top border-secondary border-lg-0">' +
                        '<a href="../properties.html" target="_blank" class="btn btn-outline-light btn-sm px-3 rounded-pill d-flex align-items-center justify-content-center gap-1">' +
                            '<i class="bi bi-box-arrow-up-right me-1"></i> View Live Site' +
                        '</a>' +
                        '<div class="d-flex align-items-center gap-2 px-2 text-white-50 small">' +
                            '<span class="d-inline-flex align-items-center justify-content-center bg-danger text-white rounded-circle fw-bold" style="width: 26px; height: 26px; font-size: 11px;">' + escapeHtml(adminName.charAt(0).toUpperCase()) + '</span>' +
                            '<span class="text-white text-truncate" style="max-width: 140px;">' + escapeHtml(adminName) + '</span>' +
                        '</div>' +
                        '<button type="button" class="btn btn-danger btn-sm px-3 rounded-pill d-flex align-items-center justify-content-center gap-1" data-action="admin-logout">' +
                            '<i class="bi bi-box-arrow-right"></i> Logout' +
                        '</button>' +
                    '</div>' +
                '</div>' +
            '</div>' +
        '</nav>';
}

function renderFooter() {
    var mount = document.getElementById('footer-mount');
    if (!mount) return;
    var year = new Date().getFullYear();

    mount.innerHTML = '' +
        '<footer class="stayhunt-footer border-top mt-auto pt-5 pb-4">' +
            '<div class="container">' +
                '<div class="row g-4 mb-4">' +
                    '<div class="col-12 col-md-4">' +
                        '<a href="index.html" class="d-inline-block mb-3 text-decoration-none">' +
                            '<img src="images/logo/logo-white.svg" alt="StayHunt" height="44">' +
                        '</a>' +
                        '<p class="text-muted small mb-3">StayHunt is a dedicated student accommodation discovery platform designed to help university students find comfortable, verified, and budget-friendly PG stays.</p>' +
                        '<p class="text-secondary small fw-medium mb-0"><i class="bi bi-heart-fill text-danger me-1"></i> <em>"Find a place that feels like home."</em></p>' +
                    '</div>' +
                    '<div class="col-6 col-md-3 offset-md-1">' +
                        '<h6 class="fw-bold text-dark mb-3 text-uppercase tracking-wider fs-7">Popular Cities</h6>' +
                        '<ul class="list-unstyled text-muted small mb-0 d-flex flex-column gap-2">' +
                            '<li><a href="properties.html?city=Lucknow" class="text-decoration-none text-secondary">Lucknow PG &amp; Hostels</a></li>' +
                            '<li><a href="properties.html?city=Delhi" class="text-decoration-none text-secondary">Delhi North &amp; South Campus</a></li>' +
                            '<li><a href="properties.html?city=Noida" class="text-decoration-none text-secondary">Noida Sector 62 &amp; KP</a></li>' +
                            '<li><a href="properties.html?city=Bangalore" class="text-decoration-none text-secondary">Bangalore Koramangala &amp; HSR</a></li>' +
                            '<li><a href="properties.html?city=Pune" class="text-decoration-none text-secondary">Pune Kothrud &amp; Viman Nagar</a></li>' +
                            '<li><a href="properties.html?city=Hyderabad" class="text-decoration-none text-secondary">Hyderabad Gachibowli &amp; Madhapur</a></li>' +
                        '</ul>' +
                    '</div>' +
                    '<div class="col-6 col-md-4">' +
                        '<h6 class="fw-bold text-dark mb-3 text-uppercase tracking-wider fs-7">Quick Links</h6>' +
                        '<ul class="list-unstyled text-muted small mb-3 d-flex flex-column gap-2">' +
                            '<li><a href="index.html" class="text-decoration-none text-secondary">Home</a></li>' +
                            '<li><a href="properties.html" class="text-decoration-none text-secondary">Browse All Properties</a></li>' +
                            '<li><a href="interested.html" class="text-decoration-none text-secondary">My Interested / Shortlist</a></li>' +
                            '<li><a href="login.html" class="text-decoration-none text-secondary">Student Login</a></li>' +
                            '<li><a href="signup.html" class="text-decoration-none text-secondary">Create Free Account</a></li>' +
                        '</ul>' +
                        '<div class="d-flex flex-wrap gap-1 pt-1">' +
                            '<span class="badge bg-light text-secondary border">HTML5</span>' +
                            '<span class="badge bg-light text-secondary border">CSS3</span>' +
                            '<span class="badge bg-light text-secondary border">Bootstrap 5</span>' +
                            '<span class="badge bg-light text-secondary border">JavaScript</span>' +
                            '<span class="badge bg-light text-secondary border">LocalStorage</span>' +
                        '</div>' +
                    '</div>' +
                '</div>' +
                '<hr class="text-muted opacity-25 my-4">' +
                '<div class="d-flex flex-column flex-sm-row justify-content-between align-items-center text-muted small gap-2">' +
                    '<p class="mb-0">&copy; ' + year + ' <strong>StayHunt</strong>. All rights reserved. <a href="https://tech.aadirishi.in/" target="_blank" rel="noopener noreferrer" class="text-decoration-none text-secondary fw-semibold">karsh tech</a>.<br>Developed by Harsh Maurya</p>' +
                    '<div class="d-flex gap-3">' +
                        '<a href="properties.html" class="text-decoration-none text-secondary">Explore PGs</a>' +
                        '<a href="login.html" class="text-decoration-none text-secondary">Student Portal</a>' +
                    '</div>' +
                '</div>' +
            '</div>' +
        '</footer>' +
        '<div class="toast-container position-fixed bottom-0 end-0 p-3" style="z-index: 1100;">' +
            '<div id="stayhuntToast" class="toast align-items-center border-0 shadow-lg text-white" role="alert" aria-live="assertive" aria-atomic="true">' +
                '<div class="d-flex">' +
                    '<div class="toast-body d-flex align-items-center gap-2" id="stayhuntToastBody">' +
                        '<i class="bi bi-info-circle-fill fs-5" id="stayhuntToastIcon"></i>' +
                        '<span id="stayhuntToastMessage">Notification message</span>' +
                    '</div>' +
                    '<button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>' +
                '</div>' +
            '</div>' +
        '</div>';
}

function renderPropertyCard(prop, colClass) {
    colClass = colClass || 'col-12 col-md-6 col-lg-4';

    var genderClass = 'badge-gender-unisex';
    if (prop.gender === 'Female') genderClass = 'badge-gender-female';
    else if (prop.gender === 'Male') genderClass = 'badge-gender-male';

    var amenities = Array.isArray(prop.amenities) ? prop.amenities : [];
    var showCount = Math.min(amenities.length, 3);
    var extraCount = amenities.length - 3;
    var isShortlisted = Boolean(prop.is_interested);

    var ratingHtml = (prop.rating && Number(prop.rating) > 0)
        ? '<span class="rating-pill shadow-xs"><i class="bi bi-star-fill text-warning"></i> ' + Number(prop.rating).toFixed(1) + '</span>'
        : '<span class="badge bg-white text-primary border shadow-xs px-2 py-1 rounded-pill fw-semibold" style="font-size: 0.75rem;"><i class="bi bi-stars text-warning me-1"></i> New</span>';

    var amenitiesHtml = '';
    for (var i = 0; i < showCount; i++) {
        amenitiesHtml += '<span class="amenity-chip"><i class="bi ' + escapeHtml(amenities[i].icon) + ' text-primary"></i> ' + escapeHtml(amenities[i].name) + '</span>';
    }
    if (extraCount > 0) {
        amenitiesHtml += '<span class="amenity-chip text-muted">+' + extraCount + ' more</span>';
    }

    return '' +
        '<div class="' + colClass + ' property-grid-item" data-property-card="' + prop.id + '">' +
            '<div class="property-card">' +
                '<div class="property-img-wrapper">' +
                    '<img src="' + escapeHtml(prop.image) + '" alt="' + escapeHtml(prop.name) + '" loading="lazy" onerror="this.onerror=null; this.src=\'images/properties/property-01-main.jpg\';">' +
                    '<div class="position-absolute top-0 start-0 m-3">' +
                        '<span class="badge ' + genderClass + ' px-2 py-1 rounded-pill shadow-xs"><i class="bi bi-person-fill me-1"></i>' + escapeHtml(prop.gender) + '</span>' +
                    '</div>' +
                    '<div class="position-absolute top-0 end-0 m-3 d-flex align-items-center gap-1">' + ratingHtml + '</div>' +
                '</div>' +
                '<div class="p-4 d-flex flex-column flex-grow-1">' +
                    '<div class="text-muted small fw-semibold mb-1 d-flex align-items-center justify-content-between">' +
                        '<span><i class="bi bi-geo-alt-fill text-danger me-1"></i> ' + escapeHtml(prop.city) + '</span>' +
                        '<span class="badge bg-light text-muted border px-2 py-1" style="font-size: 0.72rem;">Verified</span>' +
                    '</div>' +
                    '<h2 class="h5 fw-bold text-dark mb-1">' +
                        '<a href="property-details.html?id=' + prop.id + '" class="text-dark text-decoration-none">' + escapeHtml(prop.name) + '</a>' +
                    '</h2>' +
                    '<p class="text-muted small mb-3 text-truncate">' + escapeHtml(prop.address) + '</p>' +
                    '<div class="d-flex flex-wrap gap-1 mb-4">' + amenitiesHtml + '</div>' +
                    '<div class="mt-auto pt-3 border-top d-flex justify-content-between align-items-center">' +
                        '<div>' +
                            '<span class="text-muted small d-block" style="font-size: 0.75rem;">Rent per bed</span>' +
                            '<span class="fs-5 fw-bold text-dark">₹' + formatCurrency(prop.price) + '</span>' +
                            '<span class="text-muted small">/mo</span>' +
                        '</div>' +
                        '<div class="d-flex align-items-center gap-1">' +
                            '<button type="button" ' +
                                'class="btn btn-outline-danger btn-sm rounded-circle p-2 d-flex align-items-center justify-content-center btn-interest ' + (isShortlisted ? 'active text-danger' : '') + '" ' +
                                'data-property-id="' + prop.id + '" ' +
                                'data-interested="' + (isShortlisted ? 'true' : 'false') + '" ' +
                                'style="width: 36px; height: 36px;" ' +
                                'title="' + (isShortlisted ? 'Remove from shortlist' : 'Add to shortlist') + '" ' +
                                'aria-label="Toggle Interested">' +
                                '<i class="bi ' + (isShortlisted ? 'bi-heart-fill text-danger' : 'bi-heart') + '"></i>' +
                            '</button>' +
                            '<a href="property-details.html?id=' + prop.id + '" class="btn btn-primary btn-sm px-3 py-2 rounded-pill fw-semibold">View Details</a>' +
                        '</div>' +
                    '</div>' +
                '</div>' +
            '</div>' +
        '</div>';
}

// Handle heart clicks and logout clicks anywhere on the page
document.addEventListener('click', function (e) {
    var logoutBtn = e.target.closest('[data-action="logout"]');
    if (logoutBtn) {
        e.preventDefault();
        window.StayHuntStore.logout();
        window.location.href = 'index.html?logged_out=1';
        return;
    }

    var adminLogoutBtn = e.target.closest('[data-action="admin-logout"]');
    if (adminLogoutBtn) {
        e.preventDefault();
        window.StayHuntStore.logout();
        window.location.href = '../login.html?logged_out=1';
        return;
    }

    var interestBtn = e.target.closest('.btn-interest');
    if (!interestBtn) return;

    e.preventDefault();
    e.stopPropagation();

    var propertyId = interestBtn.dataset.propertyId;
    if (!propertyId) return;

    var result = window.StayHuntStore.toggleInterest(propertyId);
    if (result.require_login) {
        showStayhuntToast(result.message, 'warning');
        return;
    }

    if (result.success) {
        var isSaved = result.interested;
        var allButtons = document.querySelectorAll('.btn-interest[data-property-id="' + propertyId + '"]');
        for (var i = 0; i < allButtons.length; i++) {
            var btn = allButtons[i];
            btn.dataset.interested = isSaved ? 'true' : 'false';
            var icon = btn.querySelector('i');
            var btnText = btn.querySelector('.btn-text');

            if (btn.id === 'btn-details-interest') {
                btn.classList.toggle('btn-danger', isSaved);
                btn.classList.toggle('btn-outline-danger', !isSaved);
                if (icon) icon.className = isSaved ? 'bi bi-heart-fill' : 'bi bi-heart';
                if (btnText) btnText.textContent = isSaved ? 'Shortlisted in Your List' : 'Add to Interested List';
            } else {
                btn.classList.toggle('active', isSaved);
                btn.classList.toggle('text-danger', isSaved);
                if (icon) icon.className = isSaved ? 'bi bi-heart-fill text-danger' : 'bi bi-heart';
            }
            btn.title = isSaved ? 'Remove from shortlist' : 'Add to shortlist';
        }

        showStayhuntToast(result.message, isSaved ? 'success' : 'info');
        document.dispatchEvent(new CustomEvent('stayhunt:shortlistChanged', {
            detail: { propertyId: Number(propertyId), interested: isSaved }
        }));
    } else {
        showStayhuntToast(result.message || 'Action could not be completed.', 'danger');
    }
});

window.StayHuntUI = {
    escapeHtml: escapeHtml,
    formatCurrency: formatCurrency,
    formatDate: formatDate,
    getQueryParams: getQueryParams,
    showToast: showStayhuntToast,
    renderNavbar: renderNavbar,
    renderAdminNavbar: renderAdminNavbar,
    renderFooter: renderFooter,
    renderPropertyCard: renderPropertyCard
};
window.showStayhuntToast = showStayhuntToast;
