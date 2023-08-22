
export interface MqttAuth  {
    mountpoint: string;
    client_id:string;
    username: string;
    passhash: string;
    publish_acl: [];
    subscribe_acl: []
}
