
export function filterListings(
    listings,
    { area, type, maxRent, amenities } = {}
  ) {
    return listings.filter((listing) => {
      const matchesArea =
        area === undefined || listing.area === area;
  
      const matchesType =
        type === undefined || listing.type === type;
  
      const matchesRent =
        maxRent === undefined || listing.rent <= maxRent;
  
      const availableAmenities = listing.amenities ?? [];
  
      const matchesAmenities =
        amenities === undefined ||
        amenities.every((item) =>
          availableAmenities.includes(item)
        );
  
      return (
        matchesArea &&
        matchesType &&
        matchesRent &&
        matchesAmenities
      );
    });
  }
  
  export function sortByRent(listings, direction = "asc") {
    if (direction !== "asc" && direction !== "desc") {
      throw new Error("Direction must be asc or desc");
    }
  
    return listings.toSorted((a, b) => {
      return direction === "asc"
        ? a.rent - b.rent
        : b.rent - a.rent;
    });
  }
  
  export function groupByArea(listings) {
    return listings.reduce((groups, listing) => {
      const area = listing.area;
  
      if (!groups[area]) {
        groups[area] = [];
      }
  
      groups[area].push(listing);
  
      return groups;
    }, {});
  }
  
  export function averageRent(listings) {
    if (listings.length === 0) {
      return null;
    }
  
    const totalRent = listings.reduce(
      (total, listing) => total + listing.rent,
      0
    );
  
    return Math.round(totalRent / listings.length);
  }
  
  export function updateListing(listings, id, changes) {
    return listings.map((listing) =>
      listing.id === id
        ? { ...listing, ...changes }
        : listing
    );
  }
  