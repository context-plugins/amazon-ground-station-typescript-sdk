import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { Agent } from "./resources/agent.js";
import { Config } from "./resources/config.js";
import { Contact } from "./resources/contact.js";
import { Contacts } from "./resources/contacts.js";
import { DataflowEndpointGroup } from "./resources/dataflow-endpoint-group.js";
import { Ephemerides } from "./resources/ephemerides.js";
import { Ephemeris } from "./resources/ephemeris.js";
import { Groundstation } from "./resources/groundstation.js";
import { MinuteUsage } from "./resources/minute-usage.js";
import { Missionprofile } from "./resources/missionprofile.js";
import { Operations } from "./resources/operations.js";
import { Satellite } from "./resources/satellite.js";
import { Tags } from "./resources/tags.js";
import { Versions } from "./resources/versions.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Generated from AWS's published Smithy model for AWS Ground Station. 3 operation(s).
 */
export class AmazonGroundStationClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #agent?: Agent;
  #config?: Config;
  #contact?: Contact;
  #contacts?: Contacts;
  #dataflowEndpointGroup?: DataflowEndpointGroup;
  #ephemerides?: Ephemerides;
  #ephemeris?: Ephemeris;
  #groundstation?: Groundstation;
  #minuteUsage?: MinuteUsage;
  #missionprofile?: Missionprofile;
  #operations?: Operations;
  #satellite?: Satellite;
  #tags?: Tags;
  #versions?: Versions;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AMAZON_GROUND_STATION_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "AmazonGroundStationClient/0.1.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "0.1.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  get agent(): Agent {
    return (this.#agent ??= new Agent(this.#rawClient, this.#servers, this.#auth));
  }

  get config(): Config {
    return (this.#config ??= new Config(this.#rawClient, this.#servers, this.#auth));
  }

  get contact(): Contact {
    return (this.#contact ??= new Contact(this.#rawClient, this.#servers, this.#auth));
  }

  get contacts(): Contacts {
    return (this.#contacts ??= new Contacts(this.#rawClient, this.#servers, this.#auth));
  }

  get dataflowEndpointGroup(): DataflowEndpointGroup {
    return (this.#dataflowEndpointGroup ??= new DataflowEndpointGroup(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get ephemerides(): Ephemerides {
    return (this.#ephemerides ??= new Ephemerides(this.#rawClient, this.#servers, this.#auth));
  }

  get ephemeris(): Ephemeris {
    return (this.#ephemeris ??= new Ephemeris(this.#rawClient, this.#servers, this.#auth));
  }

  get groundstation(): Groundstation {
    return (this.#groundstation ??= new Groundstation(this.#rawClient, this.#servers, this.#auth));
  }

  get minuteUsage(): MinuteUsage {
    return (this.#minuteUsage ??= new MinuteUsage(this.#rawClient, this.#servers, this.#auth));
  }

  get missionprofile(): Missionprofile {
    return (this.#missionprofile ??= new Missionprofile(this.#rawClient, this.#servers, this.#auth));
  }

  get operations(): Operations {
    return (this.#operations ??= new Operations(this.#rawClient, this.#servers, this.#auth));
  }

  get satellite(): Satellite {
    return (this.#satellite ??= new Satellite(this.#rawClient, this.#servers, this.#auth));
  }

  get tags(): Tags {
    return (this.#tags ??= new Tags(this.#rawClient, this.#servers, this.#auth));
  }

  get versions(): Versions {
    return (this.#versions ??= new Versions(this.#rawClient, this.#servers, this.#auth));
  }
}
