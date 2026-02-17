import Array "mo:core/Array";
import Iter "mo:core/Iter";
import Time "mo:core/Time";
import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Text "mo:core/Text";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  // Initialize the access control system
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // User profile type
  public type UserProfile = {
    name : Text;
  };

  let userProfiles = Map.empty<Principal, UserProfile>();

  // User profile management functions
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Contact form types and storage
  public type ContactEntry = {
    firstName : Text;
    lastName : Text;
    institution : Text;
    message : Text;
    created : Time.Time;
  };

  let entries = Map.empty<Text, ContactEntry>();

  // Public contact form submission - accessible to everyone including guests
  public shared ({ caller }) func submitContactEntry(firstName : Text, lastName : Text, institution : Text, message : Text) : async () {
    // No authorization check - public contact form accessible to all
    let id = firstName.concat("_").concat(lastName).concat("_").concat(Time.now().toText());
    let entry : ContactEntry = {
      firstName;
      lastName;
      institution;
      message;
      created = Time.now();
    };
    entries.add(id, entry);
  };

  // Admin-only: View specific contact entry
  public query ({ caller }) func getContactEntryById(id : Text) : async ContactEntry {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view contact entries");
    };
    switch (entries.get(id)) {
      case (null) { Runtime.trap("No entry found for ID: " # id) };
      case (?entry) { entry };
    };
  };

  // Admin-only: View all contact entries
  public query ({ caller }) func getAllContactEntries() : async [ContactEntry] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view contact entries");
    };
    entries.values().toArray();
  };
};
