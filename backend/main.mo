import Time "mo:core/Time";
import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import List "mo:core/List";
import Text "mo:core/Text";
import Iter "mo:core/Iter";
import Order "mo:core/Order";
import Int "mo:core/Int";

actor {
  type Inquiry = {
    name : Text;
    email : Text;
    phone : Text;
    destinationOfInterest : Text;
    message : Text;
    timestamp : Time.Time;
  };

  module Inquiry {
    public func compare(inquiry1 : Inquiry, inquiry2 : Inquiry) : Order.Order {
      Int.compare(inquiry1.timestamp, inquiry2.timestamp);
    };
  };

  let inquiries = Map.empty<Text, Inquiry>();

  public shared ({ caller }) func submitInquiry(name : Text, email : Text, phone : Text, destinationOfInterest : Text, message : Text) : async () {
    let timestamp = Time.now();
    let id = name.concat(email).concat(timestamp.toText());

    let inquiry : Inquiry = {
      name;
      email;
      phone;
      destinationOfInterest;
      message;
      timestamp;
    };

    inquiries.add(id, inquiry);
  };

  public query ({ caller }) func getInquiry(id : Text) : async Inquiry {
    switch (inquiries.get(id)) {
      case (null) { Runtime.trap("Inquiry not found") };
      case (?inquiry) { inquiry };
    };
  };

  public query ({ caller }) func getAllInquiries() : async [Inquiry] {
    inquiries.values().toArray().sort();
  };
};
