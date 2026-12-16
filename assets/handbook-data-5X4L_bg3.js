const t=[{id:"mod01",number:"01",shortTitle:"OpenStack 概述",title:"模块 1 · OpenStack 概述与基础管理",subtitle:"云计算 5 层架构、14 年版本演进与全代码化平台体检",pages:"P.001 – P.009",status:"verified",coverImage:"./media/covers/mod01_overview_cover.jpg",sections:["1.1 情景引入","1.2 云计算与 OpenStack 发展","1.3 基础管理代码实验","1.4 小结"],accent:"cyan"},{id:"mod02",number:"02",shortTitle:"认证服务 Keystone",title:"模块 2 · OpenStack 认证服务（Keystone）",subtitle:"9 大核心概念、14 步 Fernet Token 认证与项目/用户/组/角色全代码闭环",pages:"P.010 – P.026",status:"verified",coverImage:"./media/covers/mod02_keystone_cover.jpg",sections:["2.1 情景引入","2.2 Keystone 架构与 14 步认证","2.3 认证管理全代码实战","2.4 小结"],accent:"amber"},{id:"mod03",number:"03",shortTitle:"镜像服务 Glance",title:"模块 3 · OpenStack 镜像服务（Glance）",subtitle:"RAW/QCOW2/Bare 格式、6 大镜像状态机与镜像上传/改权/删除全代码实战",pages:"P.027 – P.039",status:"verified",coverImage:"./media/covers/mod03_glance_cover.jpg",sections:["3.1 情景引入","3.2 Glance 架构与 6 种状态","3.3 镜像管理全代码实战","3.4 小结"],accent:"cyan"},{id:"mod04",number:"04",shortTitle:"计算服务 Nova",title:"模块 4 · OpenStack 计算服务（Nova）",subtitle:"Nova 调度原理、Pause vs Suspend 区别与虚拟机全生命周期代码实操",pages:"P.040 – P.059",status:"verified",coverImage:"./media/covers/mod04_nova_cover.jpg",sections:["4.1 情景引入","4.2 Nova 架构与 29 步流程","4.3 虚拟机全生命周期实战","4.4 小结"],accent:"violet"},{id:"mod05",number:"05",shortTitle:"网络服务 Neutron",title:"模块 5 · OpenStack 网络服务（Neutron）",subtitle:"ML2 插件、OVS 四层流量模型与私有子网/虚拟路由器代码实操",pages:"P.060 – P.085",status:"verified",coverImage:"./media/covers/mod05_neutron_cover.jpg",sections:["5.1 情景引入","5.2 Neutron 架构与 OVS 流量","5.3 虚拟网络与路由实战","5.4 小结"],accent:"cyan"},{id:"mod06",number:"06",shortTitle:"块存储服务 Cinder",title:"模块 6 · OpenStack 块存储服务（Cinder）",subtitle:"持久化卷架构、在线扩容 1G→2G、热挂载分离与快照按序删除实战",pages:"P.086 – P.108",status:"verified",coverImage:"./media/covers/mod06_cinder_cover.jpg",sections:["6.1 情景引入","6.2 Cinder 架构与 iSCSI 原理","6.3 云硬盘与快照实战","6.4 小结"],accent:"emerald"},{id:"mod07",number:"07",shortTitle:"对象存储服务 Swift",title:"模块 7 · OpenStack 对象存储服务（Swift）",subtitle:"一致性哈希环、Quorum (N=3,W=2,R=2) 仲裁与容器上传下载实战",pages:"P.109 – P.125",status:"verified",coverImage:"./media/covers/mod07_swift_cover.jpg",sections:["7.1 情景引入","7.2 Swift 架构与一致性哈希环","7.3 容器与对象上传下载实战","7.4 小结"],accent:"amber"},{id:"mod08",number:"08",shortTitle:"安全服务",title:"模块 8 · OpenStack 安全服务（安全组 & FWaaS）",subtitle:"Iptables 四表五链原理、1to3only 单机隔离实机验证与 FWaaS v2 规则顺序",pages:"P.126 – P.173",status:"verified",coverImage:"./media/covers/mod08_security_cover.jpg",sections:["8.1 情景引入","8.2 安全组与 FWaaS 原理对比","8.3 安全组实战 & FWaaS 指南","8.4 小结"],accent:"violet"},{id:"mod09",number:"09",shortTitle:"企业云服务部署",title:"模块 9 · 综合实战：企业云服务部署（9.1–9.6 完整全章）",subtitle:"Web/Nginx 负载均衡 + vsftpd + 5 网络 6 云主机 + 三大企业安全组全书终极收官",pages:"P.174 – P.214",status:"verified",coverImage:"./media/covers/mod09_enterprise_cover.jpg",sections:["9.1–9.4 业务拓扑与负载均衡/FTP 原理","9.5.1–9.5.3 2 台 VM 部署 6 主机全通","9.5.4–9.5.5 Web/LB/FTP 部署代码","9.5.6 三大精准安全组实机验证 & 9.6 小结"],accent:"emerald"}],e={mod01_step01_env:`+----------------------------------+------------+--------------+
| ID                               | Name       | Type         |
+----------------------------------+------------+--------------+
| 0a40963491584d34939c3da5b1c0d583 | neutron    | network      |
| 270f13b47e2345a9840a9c2b3f50a1be | nova       | compute      |
| 760d77b586994ab3a6ffcaf0bfbe5455 | aodh       | alarming     |
| 7902baa0edf349d389f70eb5f9439d90 | ceilometer | metering     |
| 802cf7643d3147e0ad0ce6e8e1f86950 | cinderv3   | volumev3     |
| 90c6fee50f814a29ae242feace0dd8f7 | gnocchi    | metric       |
| 9bfafe8c2d2a442f8d458623d296b854 | placement  | placement    |
| a790c07fac9444f2ac506e544457eff9 | cinder     | volume       |
| c01ecf7cfb4e4932b6d75a957d8bb0b8 | cinderv2   | volumev2     |
| c5ddd0fc6e8540c58f469f3ba2b5ea14 | swift      | object-store |
| e8015ead96b945b48cec630fc4066ad5 | glance     | image        |
| fb9c0cb9392f4907944afb7340e31368 | keystone   | identity     |
+----------------------------------+------------+--------------+`,mod01_step02_health:`+------------------+---------------+---------+-------+
| Binary           | Host          | Status  | State |
+------------------+---------------+---------+-------+
| nova-conductor   | rdo-openstack | enabled | up    |
| nova-scheduler   | rdo-openstack | enabled | up    |
| nova-consoleauth | rdo-openstack | enabled | up    |
| nova-compute     | rdo-openstack | enabled | up    |
+------------------+---------------+---------+-------+

+--------------------+---------------+-------+-------+
| Agent Type         | Host          | Alive | State |
+--------------------+---------------+-------+-------+
| Open vSwitch agent | rdo-openstack | :-)   | UP    |
| DHCP agent         | rdo-openstack | :-)   | UP    |
| Metering agent     | rdo-openstack | :-)   | UP    |
| Metadata agent     | rdo-openstack | :-)   | UP    |
| L3 agent           | rdo-openstack | :-)   | UP    |
+--------------------+---------------+-------+-------+`,mod01_step03_overview:`+--------------------+--------+
| Name               | Status |
+--------------------+--------+
| cirros             | active |
| cirros-0.5.2-valid | active |
+--------------------+--------+

+-----------+-------+------+-------+
| Name      |   RAM | Disk | VCPUs |
+-----------+-------+------+-------+
| m1.tiny   |   512 |    1 |     1 |
| m1.small  |  2048 |   20 |     1 |
| m1.medium |  4096 |   40 |     2 |
| m1.large  |  8192 |   80 |     4 |
| m1.xlarge | 16384 |  160 |     8 |
| small     |   512 |    5 |     1 |
+-----------+-------+------+-------+`,mod02_step01_project:`$ openstack project list
+----------------------------------+----------+
| ID                               | Name     |
+----------------------------------+----------+
| 36f0d3b8237f478b9efb9cd8fb7c62f4 | demo     |
| 75046f2693c74cd2bf6e243ba7bbe74c | admin    |
| a0db312a8194474884d30c2b5d93f46c | services |
+----------------------------------+----------+

$ openstack project create --description "Test Project" testproject
+-------------+----------------------------------+
| Field       | Value                            |
+-------------+----------------------------------+
| description | Test Project                     |
| enabled     | True                             |
| id          | 00bcf30e867d4c8a86204c044a1ae7c5 |
| name        | testproject                      |
+-------------+----------------------------------+

$ openstack project set testproject --name testproject-new
+-------------+----------------------------------+
| Field       | Value                            |
+-------------+----------------------------------+
| description | Test Project                     |
| enabled     | True                             |
| id          | 00bcf30e867d4c8a86204c044a1ae7c5 |
| name        | testproject-new                  |
+-------------+----------------------------------+

$ openstack project delete testproject-new
+----------------------------------+----------+
| ID                               | Name     |
+----------------------------------+----------+
| 36f0d3b8237f478b9efb9cd8fb7c62f4 | demo     |
| 75046f2693c74cd2bf6e243ba7bbe74c | admin    |
| a0db312a8194474884d30c2b5d93f46c | services |
+----------------------------------+----------+`,mod02_step02_user:`$ openstack user create --domain default --password johnpass john
+-----------+----------------------------------+
| Field     | Value                            |
+-----------+----------------------------------+
| domain_id | default                          |
| enabled   | True                             |
| id        | 1a1a54f08662448c9b4620abbb9fdbf3 |
| name      | john                             |
+-----------+----------------------------------+

$ openstack user set john --name john-new && openstack user set john-new --disable
+---------+----------------------------------+
| Field   | Value                            |
+---------+----------------------------------+
| enabled | False                            |
| id      | 1a1a54f08662448c9b4620abbb9fdbf3 |
| name    | john-new                         |
+---------+----------------------------------+

$ openstack user delete john-new
+----------------------------------+------------+
| ID                               | Name       |
+----------------------------------+------------+
| 3e154094538d41c69fd6f2927347c36f | glance     |
| 45c4b38923284c19a27c6dda5192ec80 | placement  |
| 5ca18dd40d47450aa0a66e57f54a3da2 | admin      |
| 6316afe15cbf4a87bcbdd975833b1918 | aodh       |
| 8587a539f9144d5e80d78f383607a5e0 | neutron    |
| 8be8697578ce4e46b977ac4ff3b7f991 | swift      |
| 9edc7a07aa074f49aae51fb76a262918 | demo       |`,mod02_step03_group:`$ openstack group create --description "Demo Group" Group1
+-------------+----------------------------------+
| Field       | Value                            |
+-------------+----------------------------------+
| description | Demo Group                       |
| id          | c976b209027b4aa2a258fdc3bf9db8dc |
| name        | Group1                           |
+-------------+----------------------------------+

$ openstack group add user Group1 demo && openstack group contains user Group1 demo
demo in group Group1

$ openstack group list
+----------------------------------+--------+
| ID                               | Name   |
+----------------------------------+--------+
| c976b209027b4aa2a258fdc3bf9db8dc | Group1 |
+----------------------------------+--------+`,mod02_step04_role:`$ openstack role create role1
+-----------+----------------------------------+
| Field     | Value                            |
+-----------+----------------------------------+
| domain_id | None                             |
| id        | 108724ba027140fc92b9e96c89b28161 |
| name      | role1                            |
+-----------+----------------------------------+

$ openstack role add --user demo --project demo role1
$ openstack role assignment list --user demo --project demo --names
+----------+--------------+-------+--------------+--------+--------+-----------+
| Role     | User         | Group | Project      | Domain | System | Inherited |
+----------+--------------+-------+--------------+--------+--------+-----------+
| role1    | demo@Default |       | demo@Default |        |        | False     |
| _member_ | demo@Default |       | demo@Default |        |        | False     |
+----------+--------------+-------+--------------+--------+--------+-----------+

$ openstack role remove --user demo --project demo role1 && openstack role delete role1
+----------------------------------+---------------+
| ID                               | Name          |
+----------------------------------+---------------+
| 3646263b131e4a619b754b23d193497e | admin         |
| 3eb257dda9b34c3d82d4df2741376e96 | SwiftOperator |
| 7cd0360a5c9b4020a339ddd8dc65feb8 | ResellerAdmin |
| 8f949adff07641b1a4013a34ac5bd85f | reader        |
| 9fe2ff9ee4384b1894a90878d3e92bab | _member_      |
| f3f634cd79234b5ea9e1a06738126eb2 | member        |
+----------------------------------+---------------+`,mod02_step05_token:`+------------+-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| Field      | Value                                                                                                                                                                                   |
+------------+-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| expires    | 2026-12-10T04:23:36+0000                                                                                                                                                                |
| id         | gAAAAABrGhs4VRWPe7k-QroiRdnrVzH0VjVUC4Y9ZWY_1rfaPWK5th9Iz_UZMeSMix7WZulszs-wz0KoUQeK7v-fC9LcUXLmBdVswJKxVqzPUOCXasj92k6eIshw-aJv4XoLqbxtkFi7AAx5BE9yRhh82aN6Vm1cJ8leMINk-rzFBU1RAK6b_jA |
| project_id | 75046f2693c74cd2bf6e243ba7bbe74c                                                                                                                                                        |
| user_id    | 5ca18dd40d47450aa0a66e57f54a3da2                                                                                                                                                        |
+------------+-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+`,mod03_step01_image_create:`$ openstack image save --file /tmp/cirros-lab.img cirros-0.5.2-valid
$ openstack image create test --file /tmp/cirros-lab.img --disk-format qcow2 --container-format bare --public
+------------------+--------------------------------------+
| Field            | Value                                |
+------------------+--------------------------------------+
| container_format | bare                                 |
| disk_format      | qcow2                                |
| id               | 7375773d-b6fd-41c3-9bd2-e7d8d07992b4 |
| name             | test                                 |
| status           | active                               |
| visibility       | public                               |
+------------------+--------------------------------------+

$ ls -lh /var/lib/glance/images/
total 32M
-rw-r----- 1 glance glance 16M Dec 10 00:41 7375773d-b6fd-41c3-9bd2-e7d8d07992b4
-rw-r----- 1 glance glance 16M Dec  8 23:38 7cd912a4-09b9-40e7-ba0d-4e07b092c204
-rw-r----- 1 glance glance 273 Aug  5  2021 f8917f11-9091-4ac4-beeb-b836fd6fe687`,mod03_step02_image_visibility:`$ openstack image set test --private
$ openstack image show test -c name -c visibility -c status
+------------+---------+
| Field      | Value   |
+------------+---------+
| name       | test    |
| status     | active  |
| visibility | private |
+------------+---------+

$ openstack image delete test && openstack image list -c Name -c Status
+--------------------+--------+
| Name               | Status |
+--------------------+--------+
| cirros             | active |
| cirros-0.5.2-valid | active |
+--------------------+--------+`,mod04_step01_flavor_vm:`$ openstack flavor create myflavor --vcpus 1 --ram 512 --disk 3 --public
+-------+----------+
| Field | Value    |
+-------+----------+
| disk  | 3        |
| name  | myflavor |
| ram   | 512      |
| vcpus | 1        |
+-------+----------+

$ openstack server create nova-vm1 --flavor myflavor --image cirros-0.5.2-valid --network inside10 --wait

+-----------+-------------------------------------------------+
| Field     | Value                                           |
+-----------+-------------------------------------------------+
| addresses | inside10=10.0.0.6                               |
| flavor    | myflavor (6e283905-96e6-4f33-a662-eef2a5e95b72) |
| name      | nova-vm1                                        |
| status    | ACTIVE                                          |
+-----------+-------------------------------------------------+`,mod04_step02_lifecycle:`$ openstack server pause nova-vm1
+------------------------+----------+
| Field                  | Value    |
+------------------------+----------+
| OS-EXT-STS:power_state | Paused   |
| name                   | nova-vm1 |
| status                 | PAUSED   |
+------------------------+----------+
$ openstack server unpause nova-vm1 && openstack server suspend nova-vm1
+------------------------+-----------+
| Field                  | Value     |
+------------------------+-----------+
| OS-EXT-STS:power_state | Shutdown  |
| name                   | nova-vm1  |
| status                 | SUSPENDED |
+------------------------+-----------+
$ openstack server resume nova-vm1 && openstack server delete nova-vm1 --wait

Lifecycle verified and cleaned up cleanly.`,mod05_step01_net_router:`$ openstack network create lab_inside1
+--------------------------+-------------+
| Field                    | Value       |
+--------------------------+-------------+
| name                     | lab_inside1 |
| provider:network_type    | vxlan       |
| provider:segmentation_id | 88          |
| status                   | ACTIVE      |
+--------------------------+-------------+
$ openstack subnet create --subnet-range 10.10.1.0/24 --network lab_inside1 lab_net1
+------------------+-----------------------+
| Field            | Value                 |
+------------------+-----------------------+
| allocation_pools | 10.10.1.2-10.10.1.254 |
| cidr             | 10.10.1.0/24          |
| gateway_ip       | 10.10.1.1             |
| name             | lab_net1              |
+------------------+-----------------------+
$ openstack router create lab_R1 && openstack router add subnet lab_R1 lab_net1
+--------+--------+
| Field  | Value  |
+--------+--------+
| name   | lab_R1 |
| status | ACTIVE |
+--------+--------+
+--------+--------------------------------------------------------------------------+
| Status | Fixed IP Addresses                                                       |
+--------+--------------------------------------------------------------------------+
| DOWN   | ip_address='10.10.1.1', subnet_id='25fc0f7c-f9f1-4aeb-8186-fe93bbd0d7cb' |
+--------+--------------------------------------------------------------------------+`,mod05_step02_ovs_cleanup:`$ ovs-vsctl list-br
br-ex
br-int
br-tun

$ openstack router remove subnet lab_R1 lab_net1 && openstack router delete lab_R1
$ openstack network delete lab_inside1
+----------+--------------------------------------+
| Name     | Subnets                              |
+----------+--------------------------------------+
| inside20 | d325c4a6-892b-4673-a84e-6046c285539e |
| inside10 | 8014e4eb-6473-4e17-84cb-01edecbef9ac |
| outside  | d015779a-d6f6-4515-9021-253d8c273e7c |
| inside50 | f7efa342-97cb-4fc5-9d20-187331fa74ac |
| inside60 | fdb19933-678a-4dbc-9dd1-d4655b1d46a7 |
+----------+--------------------------------------+`,mod06_step01_volume_extend:`$ openstack volume service list -c Binary -c Host -c Status -c State
+------------------+-------------------+---------+-------+
| Binary           | Host              | Status  | State |
+------------------+-------------------+---------+-------+
| cinder-scheduler | rdo-openstack     | enabled | up    |
| cinder-backup    | rdo-openstack     | enabled | up    |
| cinder-volume    | rdo-openstack@lvm | enabled | up    |
+------------------+-------------------+---------+-------+

$ openstack volume create --size 1 volume1
+--------+--------------------------------------+
| Field  | Value                                |
+--------+--------------------------------------+
| id     | ee5c99c9-1e9a-4877-a160-f2713fe9d77d |
| name   | volume1                              |
| size   | 1                                    |
| status | creating                             |
+--------+--------------------------------------+

$ openstack volume set --size 2 volume1
+--------+-----------+
| Field  | Value     |
+--------+-----------+
| name   | volume1   |
| size   | 2         |
| status | available |
+--------+-----------+`,mod06_step02_attach_snap:`$ openstack server add volume vHost1 volume1
+--------+---------+
| Field  | Value   |
+--------+---------+
| name   | volume1 |
| size   | 2       |
| status | in-use  |
+--------+---------+

$ openstack server remove volume vHost1 volume1

$ openstack volume snapshot create --volume volume1 snap1
+--------+--------------------------------------+
| Field  | Value                                |
+--------+--------------------------------------+
| id     | e139d6c6-cc00-49aa-ad2a-f3d885198c0c |
| name   | snap1                                |
| size   | 2                                    |
| status | creating                             |
+--------+--------------------------------------+
+--------+-----------+
| Field  | Value     |
+--------+-----------+
| name   | snap1     |
| size   | 2         |
| status | available |
+--------+-----------+

$ openstack volume snapshot delete snap1 && openstack volume delete volume1
Snapshot and volume cleaned up cleanly.`,mod07_step01_container_upload:`$ swift stat
               Account: AUTH_75046f2693c74cd2bf6e243ba7bbe74c
            Containers: 0
               Objects: 0
                 Bytes: 0
     Transfer-Encoding: chunked
       X-Put-Timestamp: 1796882194.76492
           X-Timestamp: 1796882194.76492
            X-Trans-Id: txee0064468850404ea9b8b-006b1a3f11
          Content-Type: text/plain; charset=utf-8
X-Openstack-Request-Id: txee0064468850404ea9b8b-006b1a3f11

$ openstack container create container1
+---------------------------------------+------------+------------------------------------+
| account                               | container  | x-trans-id                         |
+---------------------------------------+------------+------------------------------------+
| AUTH_75046f2693c74cd2bf6e243ba7bbe74c | container1 | txf1b63f56667547aca73d9-006b1a3f1a |
+---------------------------------------+------------+------------------------------------+

$ echo openlab > object.txt && openstack object create container1 object.txt
+------------+------------+----------------------------------+
| object     | container  | etag                             |
+------------+------------+----------------------------------+
| object.txt | container1 | 98f250ef5c20d2b190fc3ab7dc6ba537 |
+------------+------------+----------------------------------+

$ openstack object list container1
+------------+
| Name       |
+------------+
| object.txt |
+------------+`,mod07_step02_download_cleanup:`$ openstack object save --file /tmp/new-object.txt container1 object.txt && cat /tmp/new-object.txt
openlab

$ openstack container create container2 && openstack object create container2 --name test/object1.txt /tmp/object.txt
+---------------------------------------+------------+------------------------------------+
| account                               | container  | x-trans-id                         |
+---------------------------------------+------------+------------------------------------+
| AUTH_75046f2693c74cd2bf6e243ba7bbe74c | container2 | txe0c0b7f5bd634684a7760-006b1a3f4e |
+---------------------------------------+------------+------------------------------------+
+------------------+------------+----------------------------------+
| object           | container  | etag                             |
+------------------+------------+----------------------------------+
| test/object1.txt | container2 | 98f250ef5c20d2b190fc3ab7dc6ba537 |
+------------------+------------+----------------------------------+
+------------------+
| Name             |
+------------------+
| test/object1.txt |
+------------------+

$ 清理测试对象与容器
Swift containers cleaned up cleanly.`,mod08_step01_secgroup_iptables:`$ openstack security group create 1to3only
+-------------+--------------------------------------+
| Field       | Value                                |
+-------------+--------------------------------------+
| description | Allow only vm1                       |
| id          | 36940d7a-21a5-4719-945d-7af7bcecdf23 |
| name        | 1to3only                             |
+-------------+--------------------------------------+
$ openstack security group rule create --proto icmp --remote-ip 10.0.0.10/32 1to3only
+------------------+--------------------------------------+
| Field            | Value                                |
+------------------+--------------------------------------+
| direction        | ingress                              |
| id               | caa2a8d2-b292-4107-82bc-5a1240b45b42 |
| protocol         | icmp                                 |
| remote_ip_prefix | 10.0.0.10/32                         |
+------------------+--------------------------------------+

$ openstack security group rule list 1to3only
+--------------+
| IP Range     |
+--------------+
| None         |
| None         |
| 10.0.0.10/32 |
+--------------+

$ iptables -n --line-number -L neutron-openvswi-FORWARD | head -n 10
Chain neutron-openvswi-FORWARD (1 references)
num  target     prot opt source               destination         
1    neutron-openvswi-sg-chain  all  --  0.0.0.0/0            0.0.0.0/0            PHYSDEV match --physdev-out tap0608974d-d0 --physdev-is-bridged /* Direct traffic from the VM interface to the security group chain. */
2    neutron-openvswi-sg-chain  all  --  0.0.0.0/0            0.0.0.0/0            PHYSDEV match --physdev-in tap0608974d-d0 --physdev-is-bridged /* Direct traffic from the VM interface to the security group chain. */
3    neutron-openvswi-sg-chain  all  --  0.0.0.0/0            0.0.0.0/0            PHYSDEV match --physdev-out tap5dab3048-4d --physdev-is-bridged /* Direct traffic from the VM interface to the security group chain. */
4    neutron-openvswi-sg-chain  all  --  0.0.0.0/0            0.0.0.0/0            PHYSDEV match --physdev-in tap5dab3048-4d --physdev-is-bridged /* Direct traffic from the VM interface to the security group chain. */
5    neutron-openvswi-sg-chain  all  --  0.0.0.0/0            0.0.0.0/0            PHYSDEV match --physdev-out tapa2e488ed-cf --physdev-is-bridged /* Direct traffic from the VM interface to the security group chain. */
6    neutron-openvswi-sg-chain  all  --  0.0.0.0/0            0.0.0.0/0            PHYSDEV match --physdev-in tapa2e488ed-cf --physdev-is-bridged /* Direct traffic from the VM interface to the security group chain. */
7    neutron-openvswi-sg-chain  all  --  0.0.0.0/0            0.0.0.0/0            PHYSDEV match --physdev-out tapaa544095-5e --physdev-is-bridged /* Direct traffic from the VM interface to the security group chain. */
8    neutron-openvswi-sg-chain  all  --  0.0.0.0/0            0.0.0.0/0            PHYSDEV match --physdev-in tapaa544095-5e --physdev-is-bridged /* Direct traffic from the VM interface to the security group chain. */`,mod08_step02_bind_verify:`$ openstack server add security group vHost1 1to3only
+-----------------+-----------------+
| Field           | Value           |
+-----------------+-----------------+
| name            | vHost1          |
| security_groups | name='1to3only' |
|                 | name='default'  |
+-----------------+-----------------+

$ openstack server remove security group vHost1 1to3only && openstack security group delete 1to3only
+-----------------+----------------+
| Field           | Value          |
+-----------------+----------------+
| name            | vHost1         |
| security_groups | name='default' |
+-----------------+----------------+`,mod08_step03_fwaas_v2:`$ openstack firewall group rule create --protocol tcp --source-ip-address 10.0.0.10 --destination-port 22 --action deny --name ssh_deny
+-------------------+--------------------------------------+
| Field             | Value                                |
+-------------------+--------------------------------------+
| Action            | deny                                 |
| Destination Port  | 22                                   |
| ID                | f0f51cb0-3d34-4c68-8d3d-1151a52b23a9 |
| Name              | ssh_deny                             |
| Protocol          | tcp                                  |
| Source IP Address | 10.0.0.10                            |
+-------------------+--------------------------------------+

$ openstack firewall group rule create --protocol any --action allow --name permit_any
+----------+--------------------------------------+
| Field    | Value                                |
+----------+--------------------------------------+
| Action   | allow                                |
| ID       | 7d9ab75b-6c90-489f-b7f5-2129ea83cc2e |
| Name     | permit_any                           |
| Protocol | any                                  |
+----------+--------------------------------------+

$ openstack firewall group policy create --firewall-rule ssh_deny policy1
+----------------+-------------------------------------------+
| Field          | Value                                     |
+----------------+-------------------------------------------+
| Firewall Rules | [u'f0f51cb0-3d34-4c68-8d3d-1151a52b23a9'] |
| ID             | 1ca4707f-996b-4a12-8fbe-28fad1e76315      |
| Name           | policy1                                   |
+----------------+-------------------------------------------+
$ openstack firewall group policy add rule --insert-after ssh_deny policy1 permit_any
Inserted firewall rule 7d9ab75b-6c90-489f-b7f5-2129ea83cc2e in firewall policy policy1

$ openstack firewall group create --ingress-firewall-policy policy1 --name group1
+--------+-------------------------------------------+
| Field  | Value                                     |
+--------+-------------------------------------------+
| ID     | 2428ad5e-2b5f-4258-a4ef-3c5d4379d686      |
| Name   | group1                                    |
| Ports  | [u'3c1d0d9e-be52-4b28-9ff9-83e38a2cfe74'] |
| Status | PENDING_CREATE                            |
+--------+-------------------------------------------+
+-------------------+-------------------------------------------+
| Field             | Value                                     |
+-------------------+-------------------------------------------+
| Ingress Policy ID | 1ca4707f-996b-4a12-8fbe-28fad1e76315      |
| Name              | group1                                    |
| Ports             | [u'3c1d0d9e-be52-4b28-9ff9-83e38a2cfe74'] |
| Status            | ACTIVE                                    |
+-------------------+-------------------------------------------+

$ 清理测试防火墙组/策略/规则（恢复路由器原状）
FWaaS v2 verified and cleaned up cleanly!`,mod09_step00_centos74_user:`=== CentOS 7.4 (User) 系统与网卡信息 ===
CentOS Linux release 7.5.1804 (Core) 
lo               UNKNOWN        127.0.0.1/8 ::1/128 
ens33            UP             192.168.200.210/24 fe80::5eb3:d48b:9e23:b7d4/64 
virbr0           DOWN           192.168.122.1/24 
virbr0-nic       DOWN           
Default NIC: ens33

=== 添加去往 192.168.1.0/24 静态路由后的路由表（对应教材图 9-20） ===
default via 192.168.200.2 dev ens33 proto static metric 100 
192.168.1.0/24 via 192.168.200.100 dev ens33 
192.168.122.0/24 dev virbr0 proto kernel scope link src 192.168.122.1 
192.168.200.0/24 dev ens33 proto kernel scope link src 192.168.200.210 metric 100 

=== 1. 测试连通 OpenStack 宿主机 (192.168.200.100) ===
PING 192.168.200.100 (192.168.200.100) 56(84) bytes of data.
64 bytes from 192.168.200.100: icmp_seq=1 ttl=64 time=16.9 ms
64 bytes from 192.168.200.100: icmp_seq=2 ttl=64 time=1.06 ms

--- 192.168.200.100 ping statistics ---
2 packets transmitted, 2 received, 0% packet loss, time 1001ms
rtt min/avg/max/mdev = 1.068/8.985/16.902/7.917 ms

=== 2. 测试连通 OpenStack 外部网关 br-ex (192.168.1.12) ===
PING 192.168.1.12 (192.168.1.12) 56(84) bytes of data.
64 bytes from 192.168.1.12: icmp_seq=1 ttl=64 time=0.998 ms
64 bytes from 192.168.1.12: icmp_seq=2 ttl=64 time=1.47 ms

--- 192.168.1.12 ping statistics ---
2 packets transmitted, 2 received, 0% packet loss, time 1001ms
rtt min/avg/max/mdev = 0.998/1.235/1.473/0.240 ms

=== 3. 测试直连 OpenStack 内部云主机 vHost1 浮动 IP (192.168.1.112) ===
PING 192.168.1.112 (192.168.1.112) 56(84) bytes of data.
64 bytes from 192.168.1.112: icmp_seq=1 ttl=62 time=2294 ms
64 bytes from 192.168.1.112: icmp_seq=2 ttl=62 time=1474 ms
64 bytes from 192.168.1.112: icmp_seq=3 ttl=62 time=474 ms

--- 192.168.1.112 ping statistics ---
3 packets transmitted, 3 received, 0% packet loss, time 2000ms
rtt min/avg/max/mdev = 474.436/1414.615/2294.952/744.427 ms, pipe 3

=== 检查 curl / ftp 工具 ===
which: no ftp in (/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin)
/usr/bin/curl`,mod09_step01_topology:`+----------+--------------------------------------+
| Name     | Subnets                              |
+----------+--------------------------------------+
| inside20 | d325c4a6-892b-4673-a84e-6046c285539e |
| inside10 | 8014e4eb-6473-4e17-84cb-01edecbef9ac |
| outside  | d015779a-d6f6-4515-9021-253d8c273e7c |
| inside50 | f7efa342-97cb-4fc5-9d20-187331fa74ac |
| inside60 | fdb19933-678a-4dbc-9dd1-d4655b1d46a7 |
+----------+--------------------------------------+

+--------+------------------------------------------------------------------------------+
| Status | Fixed IP Addresses                                                           |
+--------+------------------------------------------------------------------------------+
| ACTIVE | ip_address='192.168.1.110', subnet_id='d015779a-d6f6-4515-9021-253d8c273e7c' |
| ACTIVE | ip_address='50.0.0.1', subnet_id='f7efa342-97cb-4fc5-9d20-187331fa74ac'      |
| ACTIVE | ip_address='20.0.0.1', subnet_id='d325c4a6-892b-4673-a84e-6046c285539e'      |
| ACTIVE | ip_address='10.0.0.1', subnet_id='8014e4eb-6473-4e17-84cb-01edecbef9ac'      |
| ACTIVE | ip_address='60.0.0.1', subnet_id='fdb19933-678a-4dbc-9dd1-d4655b1d46a7'      |
+--------+------------------------------------------------------------------------------+`,mod09_step02_instances:`+-----------------+--------+-----------------------------------+--------+
| Name            | Status | Networks                          | Flavor |
+-----------------+--------+-----------------------------------+--------+
| vServerLB       | ACTIVE | inside60=60.0.0.4                 | small  |
| vServerWeb2     | ACTIVE | inside60=60.0.0.6                 | small  |
| vServerWeb1     | ACTIVE | inside60=60.0.0.9                 | small  |
| vServerFTP_Mail | ACTIVE | inside50=50.0.0.24                | small  |
| vHost2          | ACTIVE | inside20=20.0.0.18                | small  |
| vHost1          | ACTIVE | inside10=10.0.0.10, 192.168.1.112 | small  |
+-----------------+--------+-----------------------------------+--------+

 Id    Name                           State
----------------------------------------------------
 1     instance-00000006              running
 2     instance-00000007              running
 3     instance-00000008              running
 4     instance-00000009              running
 5     instance-0000000a              running
 6     instance-0000000b              running`,mod09_step03_ping_verify:`=== 1. 检查路由器 rt1 的所有接口（对应教材图 9-50） ===
+--------------------------------------+--------+------------------------------------------------------------------------------+
| ID                                   | Status | Fixed IP Addresses                                                           |
+--------------------------------------+--------+------------------------------------------------------------------------------+
| 10fbc7bf-d673-4b9c-aed2-fcb0f0fad56c | ACTIVE | ip_address='192.168.1.110', subnet_id='d015779a-d6f6-4515-9021-253d8c273e7c' |
| 26a67a29-33e0-42fa-a50c-499a03d73552 | ACTIVE | ip_address='50.0.0.1', subnet_id='f7efa342-97cb-4fc5-9d20-187331fa74ac'      |
| 3c1d0d9e-be52-4b28-9ff9-83e38a2cfe74 | ACTIVE | ip_address='20.0.0.1', subnet_id='d325c4a6-892b-4673-a84e-6046c285539e'      |
| 7940c1fe-2943-4fd5-9348-c0df808db0de | ACTIVE | ip_address='10.0.0.1', subnet_id='8014e4eb-6473-4e17-84cb-01edecbef9ac'      |
| fd2a7587-0660-4e88-8a58-6bdcd4366dc9 | ACTIVE | ip_address='60.0.0.1', subnet_id='fdb19933-678a-4dbc-9dd1-d4655b1d46a7'      |
+--------------------------------------+--------+------------------------------------------------------------------------------+

=== 2. 检查全部 6 台云主机状态与 IP（对应教材图 9-57） ===
+-----------------+--------+-----------------------------------+--------------------+--------+
| Name            | Status | Networks                          | Image              | Flavor |
+-----------------+--------+-----------------------------------+--------------------+--------+
| vServerLB       | ACTIVE | inside60=60.0.0.4                 | cirros-0.5.2-valid | small  |
| vServerWeb2     | ACTIVE | inside60=60.0.0.6                 | cirros-0.5.2-valid | small  |
| vServerWeb1     | ACTIVE | inside60=60.0.0.9                 | cirros-0.5.2-valid | small  |
| vServerFTP_Mail | ACTIVE | inside50=50.0.0.24                | cirros-0.5.2-valid | small  |
| vHost2          | ACTIVE | inside20=20.0.0.18                | cirros-0.5.2-valid | small  |
| vHost1          | ACTIVE | inside10=10.0.0.10, 192.168.1.112 | cirros-0.5.2-valid | small  |
+-----------------+--------+-----------------------------------+--------------------+--------+

解析到的 IP：vHost1=10.0.0.10 (FIP=192.168.1.112), vHost2=20.0.0.18, FTP_Mail=50.0.0.24, Web1=60.0.0.9, Web2=60.0.0.6, LB=60.0.0.4

=== 3. 检查宿主机到 vHost1 浮动 IP (192.168.1.112) 的连通性 ===
PING 192.168.1.112 (192.168.1.112) 56(84) bytes of data.
64 bytes from 192.168.1.112: icmp_seq=1 ttl=63 time=410 ms
64 bytes from 192.168.1.112: icmp_seq=2 ttl=63 time=7.60 ms
64 bytes from 192.168.1.112: icmp_seq=3 ttl=63 time=667 ms

--- 192.168.1.112 ping statistics ---
3 packets transmitted, 3 received, 0% packet loss, time 2004ms
rtt min/avg/max/mdev = 7.604/361.897/667.930/271.728 ms

=== 4. 登录 vHost1 (192.168.1.112) 内部执行全网连通性测试（对应教材图 9-58 ~ 9-61） ===
Warning: Permanently added '192.168.1.112' (ECDSA) to the list of known hosts.\r\r
cirros@192.168.1.112's password: \r
--- [Fig 9-58] vHost1 eth0 ---\r
eth0      Link encap:Ethernet  HWaddr FA:16:3E:94:B6:9A  \r
          inet addr:10.0.0.10  Bcast:10.0.0.255  Mask:255.255.255.0\r
          inet6 addr: fe80::f816:3eff:fe94:b69a/64 Scope:Link\r
          UP BROADCAST RUNNING MULTICAST  MTU:1450  Metric:1\r
          RX packets:156 errors:0 dropped:0 overruns:0 frame:0\r
          TX packets:208 errors:0 dropped:0 overruns:0 carrier:0\r
          collisions:0 txqueuelen:1000 \r
          RX bytes:20830 (20.3 KiB)  TX bytes:22796 (22.2 KiB)\r
\r
--- [Fig 9-59] ping vHost2 (20.0.0.18) ---\r
PING 20.0.0.18 (20.0.0.18): 56 data bytes\r
64 bytes from 20.0.0.18: seq=0 ttl=63 time=27.016 ms\r
64 bytes from 20.0.0.18: seq=1 ttl=63 time=13.580 ms\r
\r
--- 20.0.0.18 ping statistics ---\r
2 packets transmitted, 2 packets received, 0% packet loss\r
round-trip min/avg/max = 13.580/20.298/27.016 ms\r
--- [Fig 9-59] ping vServerFTP_Mail (50.0.0.24) ---\r
PING 50.0.0.24 (50.0.0.24): 56 data bytes\r
64 bytes from 50.0.0.24: seq=0 ttl=63 time=27.806 ms\r
64 bytes from 50.0.0.24: seq=1 ttl=63 time=19.946 ms\r
\r
--- 50.0.0.24 ping statistics ---\r
2 packets transmitted, 2 packets received, 0% packet loss\r
round-trip min/avg/max = 19.946/23.876/27.806 ms\r
--- [Fig 9-60] ping vServerWeb1 (60.0.0.9) ---\r
PING 60.0.0.9 (60.0.0.9): 56 data bytes\r
64 bytes from 60.0.0.9: seq=0 ttl=63 time=118.912 ms\r
64 bytes from 60.0.0.9: seq=1 ttl=63 time=6.934 ms\r
\r
--- 60.0.0.9 ping statistics ---\r
2 packets transmitted, 2 packets received, 0% packet loss\r
round-trip min/avg/max = 6.934/62.923/118.912 ms\r
--- [Fig 9-60] ping vServerWeb2 (60.0.0.6) ---\r
PING 60.0.0.6 (60.0.0.6): 56 data bytes\r
64 bytes from 60.0.0.6: seq=0 ttl=63 time=25.877 ms\r
64 bytes from 60.0.0.6: seq=1 ttl=63 time=18.951 ms\r
\r
--- 60.0.0.6 ping statistics ---\r
2 packets transmitted, 2 packets received, 0% packet loss\r
round-trip min/avg/max = 18.951/22.414/25.877 ms\r
--- [Fig 9-60] ping vServerLB (60.0.0.4) ---\r
PING 60.0.0.4 (60.0.0.4): 56 data bytes\r
64 bytes from 60.0.0.4: seq=0 ttl=63 time=46.881 ms\r
64 bytes from 60.0.0.4: seq=1 ttl=63 time=26.501 ms\r
\r
--- 60.0.0.4 ping statistics ---\r
2 packets transmitted, 2 packets received, 0% packet loss\r
round-trip min/avg/max = 26.501/36.691/46.881 ms\r
--- [External Host/User Subnet] ping 192.168.200.100 ---\r
PING 192.168.200.100 (192.168.200.100): 56 data bytes\r
64 bytes from 192.168.200.100: seq=0 ttl=63 time=15.022 ms\r
64 bytes from 192.168.200.100: seq=1 ttl=63 time=10.881 ms\r
\r
--- 192.168.200.100 ping statistics ---\r
2 packets transmitted, 2 packets received, 0% packet loss\r
round-trip min/avg/max = 10.881/12.951/15.022 ms\r
--- [Fig 9-61] ping www.baidu.com ---\r
PING www.baidu.com (124.237.178.212): 56 data bytes\r
64 bytes from 124.237.178.212: seq=0 ttl=126 time=49.398 ms\r
64 bytes from 124.237.178.212: seq=1 ttl=126 time=45.301 ms\r
\r
--- www.baidu.com ping statistics ---\r
2 packets transmitted, 2 packets received, 0% packet loss\r
round-trip min/avg/max = 45.301/47.349/49.398 ms\r

=== 全部连通性验收通过！ ===`,mod09_step04_web_lb_ftp:`# 浮动 IP 映射：vServerLB=192.168.1.120 (60.0.0.4) | vServerFTP_Mail=192.168.1.103 (50.0.0.24)

$ [vServerWeb1 60.0.0.9] configure Apache2 & write index.html
<h1>This is Web Server 1</h1>

$ [vServerWeb2 60.0.0.6] configure Apache2 & write index.html
<h1>This is Web Server 2</h1>

$ [vServerLB 60.0.0.4] configure Nginx upstream myweb (60.0.0.9 & 60.0.0.6)
nginx: the configuration file /etc/nginx/nginx.conf syntax is ok
nginx: configuration file /etc/nginx/nginx.conf test is successful
LB local test #1 -> <h1>This is Web Server 1</h1>
LB local test #2 -> <h1>This is Web Server 2</h1>
LB local test #3 -> <h1>This is Web Server 1</h1>
LB local test #4 -> <h1>This is Web Server 2</h1>

$ [vServerFTP_Mail 50.0.0.24] configure vsftpd passive FTP + root access
active

$ [CentOS 7 User 192.168.200.210] 测试 Nginx 轮询负载均衡 (curl http://192.168.1.120)
请求 #1 -> <h1>This is Web Server 1</h1>
请求 #2 -> <h1>This is Web Server 2</h1>
请求 #3 -> <h1>This is Web Server 1</h1>
请求 #4 -> <h1>This is Web Server 2</h1>

$ [CentOS 7 User 192.168.200.210] 测试 vsftpd 被动模式上传与下载 (ftp://192.168.1.103)
FTP PASV 上传 uploadfile.txt 成功！
FTP PASV 下载 downloadfile.txt 内容 -> Hello from OpenStack Enterprise FTP Server!`,mod09_step05_secgroups_956:`$ 检查 4 台业务服务器当前生效的安全组绑定
  vServerWeb1 -> name='OnlyvHost2ToWebLB' name='OnlyUserToWeb' 
  vServerWeb2 -> name='OnlyvHost2ToWebLB' name='OnlyUserToWeb' 
  vServerLB -> name='OnlyvHost2ToWebLB' name='OnlyUserToWeb' 
  vServerFTP_Mail -> name='OnlyvHost1ToFTP'

=== [A] 外部 CentOS 7 User (192.168.200.210) 安全组实测 ===
$ [允许] curl http://192.168.1.120 (期望: 成功轮询 Web1/Web2)
<h1>This is Web Server 1</h1>
<h1>This is Web Server 2</h1>
$ [拦截] curl ftp://192.168.1.103:21 (期望: 被 OnlyvHost1ToFTP 拦截超时)
BLOCKED OK (Connection timed out — 外部 User 禁止访问内部 FTP！)
$ [拦截] 连接 192.168.1.120:22 SSH (期望: 被 OnlyvHost2ToWebLB 拦截超时)
BLOCKED OK (Connection timed out — 外部 User 禁止 SSH 运维 Web/LB！)

=== [B] 内部部门 A vHost1 (10.0.0.10) & 部门 B vHost2 (20.0.0.18) 安全组实测 ===
$ [允许] 部门A vHost1 -> FTP 50.0.0.24:21 (期望: 返回 220 vsFTPd)
220 (vsFTPd 3.0.3)\r
221 Goodbye.\r
$ [拦截] 部门A vHost1 -> WebLB 60.0.0.4:80 (期望: 被 OnlyUserToWeb 拦截)
BLOCKED OK (vHost1 已被 OnlyUserToWeb 精准拦截 80 端口！)
$ [拦截] 部门A vHost1 -> WebLB 60.0.0.4:22 (期望: 被 OnlyvHost2ToWebLB 拦截)
BLOCKED OK (vHost1 已被 OnlyvHost2ToWebLB 精准拦截 22 端口！)
$ [允许] 部门B vHost2 -> WebLB 60.0.0.4:22 (期望: 返回 SSH-2.0-OpenSSH)
SSH-2.0-OpenSSH_7.6p1 Ubuntu-4ubuntu0.7\r
$ [拦截] 部门B vHost2 -> FTP 50.0.0.24:21 (期望: 被 OnlyvHost1ToFTP 拦截)
BLOCKED OK (vHost2 已被 OnlyvHost1ToFTP 精准拦截 21 端口！)`},n={};function a(){return{mod03:{id:"mod03",tag:"MODULE 03 · 教材 P.027 – P.039 · 单机独立实测通过",title:"模块 3 · OpenStack 镜像服务（Glance）",subtitle:"掌握镜像格式（QCOW2/RAW）与 6 大状态转换，按教材小节逐一完成镜像盘点、上传创建、可见性修改与章末清理。",cover:"./media/covers/mod03_glance_cover.jpg",scenarioTitle:"3.1 情景引入：多应用标准化极速交付（P.027）",scenarioText:"优速网络公司需要频繁为不同业务线批量拉起操作系统环境。借助 Glance 镜像服务统一纳管标准化 QCOW2 模板，实现秒级批量克隆虚拟机。",keyPoints:[{title:"4 种访问权限（P.29）",desc:"Public（全云可见）、Private（仅当前项目可见）、Shared（指定项目共享）、Protected（防误删保护）。"},{title:"Glance 架构演进（P.29–30）",desc:"由 Glance API、Glance DB（MariaDB）与 Store Backend（本地 / Swift / Cinder）构成；旧版 Glance Registry 自 Queens 起已弃用。"},{title:"上传镜像 4 步流（图 3-3）",desc:"Keystone 颁 Token → Glance API 验 Token → 写入镜像元数据 → 后端存储落盘至 /var/lib/glance/images/。"}],steps:[{id:"mod03_step01_list",stepNo:"STEP 3.1",title:"3.3.1 查看镜像列表与 Glance 本地存储目录",bookRef:"对应教材 P.34–35",targetHost:"rdo",summary:"先查看平台已有镜像列表并导出 1 份完好样本文件 /tmp/cirros-lab.img，供后续上传实验使用。",commands:`openstack image list -c ID -c Name -c Status
ls -lh /var/lib/glance/images/
openstack image save --file /tmp/cirros-lab.img cirros-0.5.2-valid`,bookOriginalNote:"教材直接引用提前准备好的镜像文件；本步直接从本机现成完好镜像导出样本，无需外网下载！",flags:[{flag:"image save --file",meaning:"把平台中已有的 cirros-0.5.2-valid 导出到本地临时文件"},{flag:"/var/lib/glance/images/",meaning:"Glance 本地文件后端的真实镜像落盘目录"}],expectedOutput:e.mod03_step01_image_create,stillImage:"./media/stills/mod03_step01_image_create.png",beginnerTip:"千万不要删掉系统原有的 cirros-0.5.2-valid 镜像。"},{id:"mod03_step02_create",stepNo:"STEP 3.2",title:"3.3.2 上传并创建公有 QCOW2 镜像 test（图 3-11 ~ 3-13）",bookRef:"对应教材 P.35–36",targetHost:"rdo",summary:"使用标准 Glance CLI 上传 /tmp/cirros-lab.img，创建公有 QCOW2 格式镜像 test 并核对落盘文件。",commands:`openstack image create test --file /tmp/cirros-lab.img --disk-format qcow2 --container-format bare --public
openstack image show test -c id -c name -c disk_format -c visibility -c status
ls -lh /var/lib/glance/images/`,flags:[{flag:"--disk-format qcow2",meaning:"指定 KVM 最推荐的精简置备磁盘格式 QCOW2"},{flag:"--container-format bare",meaning:"无额外容器封装（最常用默认值）"},{flag:"--public",meaning:"设为公有镜像，所有项目均可见可用"}],expectedOutput:e.mod03_step01_image_create,videoClip:"./media/clips/mod03_step01_image_create.mp4",stillImage:"./media/stills/mod03_step01_image_create.png",beginnerTip:"看到 status | active 即代表镜像已成功入库并可用于创建云主机。"},{id:"mod03_step03_visibility",stepNo:"STEP 3.3",title:"3.3.3 修改镜像可见性（private）与防误删保护（protected）",bookRef:"对应教材 P.36–37（图 3-14 ~ 3-16）",targetHost:"rdo",summary:"演练将公有镜像改为仅当前项目可见的私有镜像，并体验受保护锁（protected）开关。",commands:`openstack image set test --private --protected
openstack image show test -c name -c visibility -c protected -c status
# 解除保护锁（否则下一步无法删除）
openstack image set test --unprotected`,flags:[{flag:"--private",meaning:"将访问权限从 public 收紧为仅本租户可见"},{flag:"--protected / --unprotected",meaning:"开启或解除防误删锁，生产基础镜像强烈建议开启"}],expectedOutput:e.mod03_step02_image_visibility,videoClip:"./media/clips/mod03_step02_image_visibility.mp4",stillImage:"./media/stills/mod03_step02_image_visibility.png",beginnerTip:"若删除重要镜像时提示 Image is protected，先执行 --unprotected 即可。"},{id:"mod03_step04_cleanup",stepNo:"STEP 3.4",title:"章末一键清理：删除测试镜像 test 与本地临时文件",bookRef:"对应教材 P.38（图 3-17 ~ 3-18）",targetHost:"rdo",isCleanup:!0,summary:"清理本章创建的测试镜像与 /tmp 样本文件，保持 Glance 仓库整洁，不影响后续章节。",commands:`openstack image delete test 2>/dev/null || true
rm -f /tmp/cirros-lab.img
openstack image list -c Name -c Status`,flags:[{flag:"image delete test",meaning:"彻底删除测试镜像释放磁盘空间"}],expectedOutput:"测试镜像 test 已删除，镜像列表恢复原状。",beginnerTip:"做完一章清理一章，平台永不积灰、不占空间！"}],horizon:{title:"在 Horizon 镜像管理页面可视化核对上传与权限",bookRef:"对应图 3-16 ~ 图 3-23",url:"http://192.168.200.100/dashboard/project/images",username:"admin",password:"9a02353d4e2c4c45",menuPath:["项目","计算","镜像"],whatToCheck:["核对可用镜像 cirros-0.5.2-valid 状态为「运行中（Active）」、格式 QCOW2、可见性公有；","在 STEP 3.4 清理之前刷新该页，可亲眼看到 test 镜像的可见性已变为「私有」。"],fallbackHint:"小技巧：在网页里点「编辑镜像」即可图形化修改名称、受保护状态与最小内存要求。"},summary:"模块 3 按小节跑通了镜像盘点、QCOW2 上传、可见性/保护锁修改与章末清理完整闭环。"},mod04:{id:"mod04",tag:"MODULE 04 · 教材 P.040 – P.059 · 单机独立实测通过",title:"模块 4 · OpenStack 计算服务（Nova）",subtitle:"拆解 Nova 四大组件与调度机制，自建本章独立私网，逐小节演练规格创建、启机、暂停、挂起与章末清理（零跨章依赖）。",cover:"./media/covers/mod04_nova_cover.jpg",scenarioTitle:"4.1 情景引入：海量算力统一池化与弹性伸缩（P.040）",scenarioText:"优速网络公司部署 Nova 计算中枢，通过 Libvirt 统一纳管底层 KVM 宿主机，让运维人员只需标准命令即可完成云主机全生命周期调度。",keyPoints:[{title:"Nova 四大核心组件（P.41–42）",desc:"Nova-API（接请求）、Nova-Scheduler + Placement（过滤+权重选宿主机）、Nova-Conductor（代操作 DB）、Nova-Compute（调 KVM 启停虚机）。"},{title:"4 种状态维度（P.44）",desc:"VM_State（稳定态）、Task_State（过渡态如 spawning）、Status（对外状态）、Power_State（电源态 1=Running / 3=Paused / 4=Shutdown）。"},{title:"Pause vs Suspend（P.53–54）",desc:"Pause 仅冻结 CPU（内存不释放，恢复毫秒级）；Suspend 把内存转存硬盘并释放 RAM（适合释放宿主机内存）。"}],steps:[{id:"mod04_step01_prereq",stepNo:"STEP 4.1",title:"4.3.1 前置准备：创建规格 myflavor 与本章独立私网 mod04_net",bookRef:"对应教材 P.50（图 4-18）· 本章独立自洽",targetHost:"rdo",summary:"按教材规格创建 myflavor，并顺手建一条本章专属的独立私有网络 mod04_net，无需依赖其他章节网络即可直接开虚机！",commands:`openstack flavor show myflavor >/dev/null 2>&1 || \\
  openstack flavor create myflavor --vcpus 1 --ram 512 --disk 3 --public
openstack network show mod04_net >/dev/null 2>&1 || openstack network create mod04_net
openstack subnet show mod04_sub >/dev/null 2>&1 || \\
  openstack subnet create mod04_sub --network mod04_net --subnet-range 10.40.0.0/24
openstack flavor show myflavor -c name -c vcpus -c ram -c disk`,bookOriginalNote:"独立自洽设计：不再依赖模块 9 的 inside10，单开模块 4 也能 100% 直接跑通！",flags:[{flag:"flavor create myflavor",meaning:"创建 1 vCPU、512MB RAM、3GB 根盘的轻量规格"},{flag:"mod04_net (10.40.0.0/24)",meaning:"本章专属测试私网，章末 STEP 4.5 会自动清理干净"}],expectedOutput:"myflavor 与 mod04_net 创建成功，随时可启动云主机。",beginnerTip:"这组命令全部做了幂等判断，重复复制执行也不会报错。"},{id:"mod04_step02_create_vm",stepNo:"STEP 4.2",title:"4.3.2 启动云主机 nova-vm1 并核对 ACTIVE 状态（图 4-19 ~ 4-24）",bookRef:"对应教材 P.51–52",targetHost:"rdo",summary:"自动提取 admin 默认安全组 UUID，在 mod04_net 上启动轻量云主机 nova-vm1 并等待开机就绪。",commands:`ADMIN_SG=$(openstack security group list --project admin -f value -c ID -c Name | awk '$2=="default"{print $1; exit}')
openstack server create nova-vm1 --flavor myflavor --image cirros-0.5.2-valid --network mod04_net --security-group "$ADMIN_SG" --wait
openstack server show nova-vm1 -c name -c status -c addresses -c OS-EXT-STS:power_state`,flags:[{flag:'--security-group "$ADMIN_SG"',meaning:"按 admin 安全组 UUID 传参，彻底规避多项目 default 重名报错"},{flag:"--wait",meaning:"等待 Nova 调度并启动完毕再返回结果"}],expectedOutput:e.mod04_step01_flavor_vm,videoClip:"./media/clips/mod04_step01_flavor_vm.mp4",stillImage:"./media/stills/mod04_step01_flavor_vm.png",beginnerTip:"看到 status | ACTIVE 就代表 KVM 虚拟机已经真正跑起来了！"},{id:"mod04_step03_pause",stepNo:"STEP 4.3",title:"4.3.3 演练暂停（Pause）与取消暂停（Unpause）",bookRef:"对应教材 P.53（图 4-28 ~ 4-30）",targetHost:"rdo",summary:"冻结云主机 CPU 但保留内存数据，对比查看 status 与 power_state 变化后恢复运行。",commands:`openstack server pause nova-vm1
openstack server show nova-vm1 -c name -c status -c OS-EXT-STS:power_state
openstack server unpause nova-vm1
openstack server show nova-vm1 -c name -c status -c OS-EXT-STS:power_state`,flags:[{flag:"server pause",meaning:"冻结 CPU，内存数据仍留在 RAM 中，status=PAUSED"},{flag:"server unpause",meaning:"毫秒级恢复运行，status 回到 ACTIVE"}],expectedOutput:"暂停时 status=PAUSED、power_state=Paused；取消暂停后恢复 ACTIVE / Running。",beginnerTip:"Pause 与 Suspend 不能直接互转，必须先恢复回 ACTIVE 状态。"},{id:"mod04_step04_suspend",stepNo:"STEP 4.4",title:"4.3.4 演练挂起（Suspend）与唤醒（Resume）",bookRef:"对应教材 P.54（图 4-31 ~ 4-33）",targetHost:"rdo",summary:"将内存现场保存到宿主机磁盘并释放 RAM，观察 power_state 变为 Shutdown，随后唤醒恢复。",commands:`openstack server suspend nova-vm1
openstack server show nova-vm1 -c name -c status -c OS-EXT-STS:power_state
openstack server resume nova-vm1
openstack server show nova-vm1 -c name -c status -c OS-EXT-STS:power_state`,flags:[{flag:"server suspend",meaning:"内存状态落盘并释放 RAM，status=SUSPENDED、power_state=Shutdown"},{flag:"server resume",meaning:"从磁盘读回内存状态恢复运行"}],expectedOutput:e.mod04_step02_lifecycle,videoClip:"./media/clips/mod04_step02_lifecycle.mp4",stillImage:"./media/stills/mod04_step02_lifecycle.png",beginnerTip:"考试最爱问 Pause 和 Suspend 的区别：一个数据留内存，一个落盘释放内存！"},{id:"mod04_step05_cleanup",stepNo:"STEP 4.5",title:"章末一键清理：删除 nova-vm1、myflavor 与本章私网 mod04_net",bookRef:"对应教材 P.54（图 4-34）· 章节独立收尾",targetHost:"rdo",isCleanup:!0,summary:"彻底回收本章创建的云主机、自定义规格与测试私网，不留任何残留。",commands:`openstack server delete nova-vm1 --wait 2>/dev/null || true
openstack flavor delete myflavor 2>/dev/null || true
openstack network delete mod04_net 2>/dev/null || true
echo "模块 4 全部测试资源已清理完毕！"`,flags:[{flag:"server delete --wait",meaning:"先彻底释放虚机占用的网卡端口，随后才能顺利删除网络"}],expectedOutput:"模块 4 全部测试资源已清理完毕！",beginnerTip:"按「删实例 → 删规格 → 删网络」顺序清理，100% 零残留。"}],horizon:{title:"在 Horizon 实例列表查看状态变化与打开 VNC 控制台",bookRef:"对应图 4-25 ~ 图 4-50",url:"http://192.168.200.100/dashboard/project/instances",username:"admin",password:"9a02353d4e2c4c45",menuPath:["项目","计算","实例"],whatToCheck:["在实例列表直观查看每台云主机的「状态」「电源状态」与「IP 地址」；","点击实例右侧下拉菜单 →「控制台」，输入 cirros / gocubsgo 即可直接操作虚拟机终端。"],fallbackHint:"小提醒：本机新版 CirrOS 0.5.2 的默认密码是 gocubsgo！"},summary:"模块 4 完全独立自洽，按教材小节跑通规格、建机、暂停、挂起与章末清理全流程。"},mod05:{id:"mod05",tag:"MODULE 05 · 教材 P.060 – P.085 · 单机独立实测通过",title:"模块 5 · OpenStack 网络服务（Neutron）",subtitle:"吃透 ML2 插件与 OVS 三网桥模型，按教材小节逐一完成私网/子网创建、路由器挂载、OVS 网桥核验与逆序清理。",cover:"./media/covers/mod05_neutron_cover.jpg",scenarioTitle:"5.1 情景引入：多租户隔离与跨网段灵活路由（P.060）",scenarioText:"企业云中不同业务线需要完全独立的二层私网（允许不同租户复用相同 IP 段），同时通过虚拟路由器实现跨网段三层转发。",keyPoints:[{title:"ML2 双驱动架构（图 5-4）",desc:"Type Drivers 负责网络类型（Flat/VLAN/VXLAN）；Mechanism Drivers 负责具体虚拟交换机（Open vSwitch / Linux Bridge）。"},{title:"四大核心网络资源（P.64）",desc:"Network（二层广播域）、Subnet（三层 IP 段/网关/DHCP）、Port（虚拟网卡口）、Router（三层路由命名空间）。"},{title:"OVS 三大核心网桥（图 5-9）",desc:"br-int（集成交换网桥）、br-tun（VXLAN 隧道网桥）、br-ex（外部出口网桥）。"}],steps:[{id:"mod05_step01_net_sub",stepNo:"STEP 5.1",title:"5.3.1 创建租户 VXLAN 私有网络 lab_inside1 与子网 lab_net1",bookRef:"对应教材 P.71–72（图 5-14 ~ 5-17）",targetHost:"rdo",summary:"创建隔离的二层 VXLAN 网络，并在其上划定 10.10.1.0/24 子网（自动分配网关 10.10.1.1 与 DHCP）。",commands:`openstack network create lab_inside1
openstack subnet create --subnet-range 10.10.1.0/24 --network lab_inside1 lab_net1
openstack subnet show lab_net1 -c name -c cidr -c gateway_ip -c allocation_pools`,flags:[{flag:"network create lab_inside1",meaning:"自动分配 VXLAN 分段 ID 创建租户私有网络"},{flag:"--subnet-range 10.10.1.0/24",meaning:"指定网段 CIDR，默认 .1 作为网关并开启 DHCP"}],expectedOutput:e.mod05_step01_net_router,beginnerTip:"采用 lab_inside1 独立命名，绝不与模块 9 网络冲突。"},{id:"mod05_step02_router",stepNo:"STEP 5.2",title:"5.3.2 创建虚拟路由器 lab_R1 并挂载子网接口（图 5-18 ~ 5-21）",bookRef:"对应教材 P.73–74",targetHost:"rdo",summary:"新建三层虚拟路由器 lab_R1，把 lab_net1 子网接入路由器并查看生成的网关端口。",commands:`openstack router create lab_R1
openstack router add subnet lab_R1 lab_net1
openstack port list --router lab_R1 -c Status -c "Fixed IP Addresses"`,flags:[{flag:"router add subnet",meaning:"在虚拟路由器上插入网关口 10.10.1.1 连通该子网"}],expectedOutput:e.mod05_step01_net_router,videoClip:"./media/clips/mod05_step01_net_router.mp4",stillImage:"./media/stills/mod05_step01_net_router.png",beginnerTip:"记住建网顺序：网络 → 子网 → 路由器 → 挂子网接口。"},{id:"mod05_step03_ovs",stepNo:"STEP 5.3",title:"5.3.3 核验宿主机底层 OVS 三大网桥与网络命名空间",bookRef:"对应教材 P.67（图 5-9）",targetHost:"rdo",summary:"用 Linux 底层工具直接观察 Neutron 在宿主机内核中创建的 OVS 网桥与 qrouter/qdhcp 隔离命名空间。",commands:`ovs-vsctl list-br
ip netns list`,flags:[{flag:"ovs-vsctl list-br",meaning:"列出当前宿主机运行的 Open vSwitch 网桥（br-ex / br-int / br-tun）"},{flag:"ip netns list",meaning:"查看每个虚拟路由器（qrouter-*）与子网 DHCP（qdhcp-*）的独立命名空间"}],expectedOutput:"输出 br-ex / br-int / br-tun 三大网桥以及对应的 qrouter / qdhcp 命名空间列表。",beginnerTip:"Neutron 之所以允许不同租户使用相同 10.0.0.0/24 网段而不冲突，全靠 Linux Network Namespace 隔离！"},{id:"mod05_step04_cleanup",stepNo:"STEP 5.4",title:"章末一键清理：按严格逆序拆除路由接口、路由与私有网络",bookRef:"对应教材 P.76（图 5-26）· 章节独立收尾",targetHost:"rdo",isCleanup:!0,summary:"演练并执行「拔子网接口 → 删路由器 → 删网络」的标准逆序清理。",commands:`openstack router remove subnet lab_R1 lab_net1 2>/dev/null || true
openstack router delete lab_R1 2>/dev/null || true
openstack network delete lab_inside1 2>/dev/null || true
openstack network list -c Name -c Subnets`,flags:[{flag:"router remove subnet",meaning:"必须先拔掉子网接口，否则直接删路由器会报 in use 错误"}],expectedOutput:e.mod05_step02_ovs_cleanup,videoClip:"./media/clips/mod05_step02_ovs_cleanup.mp4",stillImage:"./media/stills/mod05_step02_ovs_cleanup.png",beginnerTip:"90% 新手删不掉网络都是顺序反了，记住口诀：删虚机 → 拔路由口 → 删路由 → 删网络！"}],horizon:{title:"在 Horizon 网络与路由界面核对逻辑拓扑",bookRef:"对应图 5-10 ~ 图 5-49",url:"http://192.168.200.100/dashboard/project/network_topology/",username:"admin",password:"9a02353d4e2c4c45",menuPath:["项目","网络","网络拓扑 / 网络 / 路由"],whatToCheck:["在「网络拓扑」里直观看到路由器如何连接内部子网与外部网络；","在「管理员 → 网络 → 网络」可查看供应商类型（Flat / VXLAN）与分段 ID。"],fallbackHint:"想看 5 网络 6 主机的完整企业拓扑实测，请继续学习「模块 9 企业云服务部署」！"},summary:"模块 5 按小节吃透了私网/子网、虚拟路由、底层 OVS/Namespace 与逆序清理铁律。"},mod06:{id:"mod06",tag:"MODULE 06 · 教材 P.086 – P.108 · 单机独立实测通过",title:"模块 6 · OpenStack 块存储服务（Cinder）",subtitle:"在实机 LVM 后端逐小节跑通建卷、1G→2G 扩容、自建测试机热挂载/分离、快照备份与章末按序清理（零跨章依赖）。",cover:"./media/covers/mod06_cinder_cover.jpg",scenarioTitle:"6.1 情景引入：数据库持久化与弹性扩容需求（P.086）",scenarioText:"云主机自带本地临时盘会随实例删除而销毁。企业核心数据必须使用 Cinder 块存储卷：可随时在线扩容、热插拔迁移与快照回滚。",keyPoints:[{title:"三大持久存储对比（P.87）",desc:"块存储（Cinder，像外接硬盘 /dev/vdb）、对象存储（Swift，海量 HTTP 文件存取）、文件存储（Manila，多机共享 NFS）。"},{title:"Filter-Scheduler 调度（P.88）",desc:"先按可用域与容量过滤，再按剩余容量（CapacityWeigher）打分选出最优后端。"},{title:"双框架解耦（图 6-2 & 6-3）",desc:"Driver 对接 LVM / Ceph；Plug-in 通过 iSCSI / FC 把远端块设备映射到计算节点。"}],steps:[{id:"mod06_step01_create",stepNo:"STEP 6.1",title:"6.3.1 核验 Cinder LVM 后端并创建 1GB 云硬盘 volume1",bookRef:"对应教材 P.93（图 6-8 ~ 6-10）",targetHost:"rdo",summary:"确认 cinder-volume@lvm 服务存活后，从 LVM 卷组划出 1GB 持久化云硬盘并等待其变为 available。",commands:`openstack volume service list -c Binary -c Host -c Status -c State
openstack volume show volume1 >/dev/null 2>&1 || openstack volume create --size 1 volume1
for i in $(seq 1 15); do [ "$(openstack volume show volume1 -f value -c status)" = "available" ] && break; sleep 2; done
openstack volume show volume1 -c id -c name -c size -c status`,flags:[{flag:"volume create --size 1",meaning:"从本机 LVM 卷组 cinder-volumes 划出 1 GiB 持久化卷"}],expectedOutput:e.mod06_step01_volume_extend,beginnerTip:"等待 2~3 秒 status 从 creating 变为 available 即可进行下一步扩容。"},{id:"mod06_step02_extend",stepNo:"STEP 6.2",title:"6.3.2 在线将云硬盘 volume1 从 1GB 扩容至 2GB",bookRef:"对应教材 P.99（图 6-31）",targetHost:"rdo",summary:"演示 Cinder 弹性扩容能力，将处于 available 状态的 volume1 无损扩大至 2GB。",commands:`openstack volume set --size 2 volume1
sleep 2
openstack volume show volume1 -c name -c size -c status`,flags:[{flag:"volume set --size 2",meaning:"在线扩容至 2 GiB（Cinder 卷只允许扩容，不允许缩容）"}],expectedOutput:"volume1 的 size 变为 2，status 为 available。",videoClip:"./media/clips/mod06_step01_volume_extend.mp4",stillImage:"./media/stills/mod06_step01_volume_extend.png",beginnerTip:"扩容要求卷处于 available（未挂载）状态；若已挂载需先卸载再扩。"},{id:"mod06_step03_attach",stepNo:"STEP 6.3",title:"6.3.3 自建本章测试机 mod06_vm 并演练热挂载与安全卸载",bookRef:"对应教材 P.94（图 6-11 ~ 6-15）· 本章独立自洽",targetHost:"rdo",summary:"独立拉起 1 台轻量测试机 mod06_vm（不依赖模块 9！），将 2GB 的 volume1 热挂载验证变为 in-use 后安全卸载。",commands:`# 1. 准备本章独立轻量测试机 mod06_vm
openstack network show mod06_net >/dev/null 2>&1 || openstack network create mod06_net
openstack subnet show mod06_sub >/dev/null 2>&1 || openstack subnet create mod06_sub --network mod06_net --subnet-range 10.60.0.0/24
ADMIN_SG=$(openstack security group list --project admin -f value -c ID -c Name | awk '$2=="default"{print $1; exit}')
openstack server show mod06_vm >/dev/null 2>&1 || \\
  openstack server create mod06_vm --image cirros-0.5.2-valid --flavor m1.tiny --network mod06_net --security-group "$ADMIN_SG" --wait

# 2. 热挂载卷到 mod06_vm → 核对变为 in-use → 安全卸载
openstack server add volume mod06_vm volume1
sleep 3
openstack volume show volume1 -c name -c status -c size
openstack server remove volume mod06_vm volume1
sleep 3
openstack volume show volume1 -c name -c status -c size`,bookOriginalNote:"教材 P.94 正文把 volume1 误印成了 vloume1，本步已修正拼写并自建独立测试机，单章直接 0 报错跑通！",flags:[{flag:"server add volume",meaning:"热插拔挂载云硬盘（虚机内 lsblk 会立刻多出 /dev/vdb）"},{flag:"server remove volume",meaning:"安全卸载云硬盘，状态恢复 available"}],expectedOutput:e.mod06_step02_attach_snap,beginnerTip:"再也不用先做模块 9 才有虚拟机可以挂盘，本章自带轻量测试机！"},{id:"mod06_step04_snapshot",stepNo:"STEP 6.4",title:"6.3.4 为云硬盘创建快照 snap1 并核验可用状态",bookRef:"对应教材 P.105–107（图 6-46 ~ 6-55）",targetHost:"rdo",summary:"为 2GB 的 volume1 拍摄时间点快照 snap1，用于数据备份或克隆新卷。",commands:`openstack volume snapshot create --volume volume1 snap1
sleep 3
openstack volume snapshot show snap1 -c id -c name -c size -c status`,flags:[{flag:"volume snapshot create",meaning:"为指定云硬盘拍摄时间点快照"}],expectedOutput:"快照 snap1 创建成功，size=2、status=available。",videoClip:"./media/clips/mod06_step02_attach_snap.mp4",stillImage:"./media/stills/mod06_step02_attach_snap.png",beginnerTip:"存在快照的云硬盘无法直接删除，必须先删快照再删原卷！"},{id:"mod06_step05_cleanup",stepNo:"STEP 6.5",title:"章末一键清理：先删快照 snap1 → 再删 volume1 → 清理测试机",bookRef:"对应教材 P.108（图 6-56 ~ 6-57）· 章节独立收尾",targetHost:"rdo",isCleanup:!0,summary:"按依赖顺序彻底回收快照、云硬盘与本章临时测试机和网络。",commands:`openstack volume snapshot delete snap1 2>/dev/null || true
for i in $(seq 1 15); do openstack volume snapshot show snap1 >/dev/null 2>&1 || break; sleep 2; done
for vid in $(openstack volume list --name volume1 -f value -c ID); do openstack volume delete "$vid" 2>/dev/null || true; done
openstack server delete mod06_vm --wait 2>/dev/null || true
openstack network delete mod06_net 2>/dev/null || true
echo "模块 6 全部测试资源已清理完毕！"`,flags:[{flag:"先删 snapshot 再删 volume",meaning:"避免报 Volume still has dependent snapshots 错误"}],expectedOutput:"模块 6 全部测试资源已清理完毕！",beginnerTip:"清理干净后可放心进入下一章学习。"}],horizon:{title:"在 Horizon 卷与快照页面可视化核对挂载状态",bookRef:"对应图 6-16 ~ 图 6-57",url:"http://192.168.200.100/dashboard/project/volumes/",username:"admin",password:"9a02353d4e2c4c45",menuPath:["项目","卷","卷 / 快照"],whatToCheck:["查看卷列表中「大小」「状态（可用 / 正在使用）」「连接到（挂载的虚拟机与 /dev/vdb）」；","切换到「快照」标签页直观查看 snap1 与源卷关系。"],fallbackHint:"想体验从卷直接启动虚拟机，建卷时加上 --image cirros-0.5.2-valid 即可！"},summary:"模块 6 独立完整跑通了建卷、扩容、热挂载/卸载、快照与章末按序清理。"},mod07:{id:"mod07",tag:"MODULE 07 · 教材 P.109 – P.125 · 单机独立实测通过",title:"模块 7 · OpenStack 对象存储服务（Swift）",subtitle:"理解一致性哈希环与 Quorum 仲裁，按小节逐一完成账户检查、容器创建、对象上传下载、伪目录管理与章末清理。",cover:"./media/covers/mod07_swift_cover.jpg",scenarioTitle:"7.1 情景引入：海量图片音视频多媒体存储平台（P.109）",scenarioText:"Swift 采用 REST HTTP 接口、3 副本冗余与一致性哈希环，支撑 PB 级非结构化文件高可用存取。",keyPoints:[{title:"三层逻辑结构（P.111）",desc:"Account（账户空间）→ Container（容器/桶，不能嵌套但可用斜杠模拟目录）→ Object（文件对象 + 元数据）。"},{title:"存储层五级粒度（P.111）",desc:"Region → Zone（故障域）→ Storage Node → Device（磁盘）→ Partition（分区）。"},{title:"一致性哈希与 Quorum（P.114–115）",desc:"虚拟节点消除数据倾斜；默认 N=3、W=2、R=2，满足 W+R>N 保障强一致性。"}],steps:[{id:"mod07_step01_stat_container",stepNo:"STEP 7.1",title:"7.3.1 检查 Swift 账户状态并创建容器 container1",bookRef:"对应教材 P.117（图 7-10 ~ 7-12）",targetHost:"rdo",summary:"使用 swift stat 确认对象存储服务在线，并新建对象容器 container1。",commands:`swift stat
openstack container create container1
openstack container list`,flags:[{flag:"swift stat",meaning:"查看当前租户的容器数、对象数与已占空间"},{flag:"container create container1",meaning:"新建名为 container1 的对象存储桶"}],expectedOutput:e.mod07_step01_container_upload,beginnerTip:"你的 RDO 虚拟机开箱自带完整 Swift 服务，直接可用！"},{id:"mod07_step02_upload_download",stepNo:"STEP 7.2",title:"7.3.2 上传对象 object.txt 并下载另存校验内容",bookRef:"对应教材 P.118（图 7-13 ~ 7-16）",targetHost:"rdo",summary:"生成本地测试文件 object.txt（内容 openlab），上传至 container1 后再下载另存为 new-object.txt 核验内容一致。",commands:`cd /tmp && echo openlab > object.txt
openstack object create container1 object.txt
openstack object list container1
openstack object save --file /tmp/new-object.txt container1 object.txt
cat /tmp/new-object.txt`,flags:[{flag:"object create",meaning:"通过 HTTP REST API 将本地文件上传到指定容器"},{flag:"object save --file",meaning:"从云端容器拉取对象并保存为本地文件"}],expectedOutput:"object list 显示 object.txt，下载后 cat 输出 openlab。",videoClip:"./media/clips/mod07_step01_container_upload.mp4",stillImage:"./media/stills/mod07_step01_container_upload.png",beginnerTip:"每次上传都会计算 MD5 etag 校验码，保证数据零损坏。"},{id:"mod07_step03_pseudo_dir",stepNo:"STEP 7.3",title:"7.3.3 创建容器 container2 并演练伪目录对象 test/object1.txt",bookRef:"对应教材 P.119–124（图 7-17 ~ 7-35）",targetHost:"rdo",summary:"将原书 Horizon 网页里「新建目录 test 再上传 object1.txt」完整代码化，理解对象存储的斜杠伪目录原理。",commands:`openstack container create container2
openstack object create container2 --name test/object1.txt /tmp/object.txt
openstack object list container2`,flags:[{flag:"--name test/object1.txt",meaning:"通过带斜杠的对象名前缀在容器中模拟文件夹层级"}],expectedOutput:e.mod07_step02_download_cleanup,videoClip:"./media/clips/mod07_step02_download_cleanup.mp4",stillImage:"./media/stills/mod07_step02_download_cleanup.png",beginnerTip:"对象存储底层并没有真实目录，斜杠前缀就是它的“文件夹”！"},{id:"mod07_step04_cleanup",stepNo:"STEP 7.4",title:"章末一键清理：先删对象再删容器及本地临时文件",bookRef:"对应教材 P.125（图 7-36 ~ 7-38）· 章节独立收尾",targetHost:"rdo",isCleanup:!0,summary:"Swift 禁止直接删除非空容器，本步按规范先清空对象再删除 container1 与 container2。",commands:`openstack object delete container1 object.txt 2>/dev/null || true
openstack container delete container1 2>/dev/null || true
openstack object delete container2 test/object1.txt 2>/dev/null || true
openstack container delete container2 2>/dev/null || true
rm -f /tmp/object.txt /tmp/new-object.txt
echo "模块 7 全部测试容器与对象已清理完毕！"`,flags:[{flag:"先删 object 再删 container",meaning:"清空容器内所有对象后才能顺利删除容器"}],expectedOutput:"模块 7 全部测试容器与对象已清理完毕！",beginnerTip:"对比记忆：Cinder 像移动硬盘，Swift 像云盘/OSS！"}],horizon:{title:"在 Horizon 对象存储容器页面浏览上传的文件与目录",bookRef:"对应图 7-17 ~ 图 7-38",url:"http://192.168.200.100/dashboard/project/containers/",username:"admin",password:"9a02353d4e2c4c45",menuPath:["项目","对象存储","容器"],whatToCheck:["在 STEP 7.4 清理之前，刷新此页即可点击进入 container2 → test 目录看到 object1.txt；","支持一键下载校验内容为 openlab。"],fallbackHint:"可以在「互动图解」里拖动一致性哈希环，直观理解对象是如何分配到 3 个 Zone 的！"},summary:"模块 7 按小节跑通了 Swift 容器、对象上传下载、伪目录与章末清理全流程。"},mod08:{id:"mod08",tag:"MODULE 08 · P.126 – P.173 · 单机独立实测通过",title:"OpenStack 安全服务（安全组 & FWaaS）",subtitle:"透视 Iptables 底层规则链，自建本章测试机与路由，逐小节实机跑通 1to3only 安全组与 FWaaS v2 防火墙（零跨章依赖）。",cover:"./media/covers/mod08_security_cover.jpg",scenarioTitle:"8.1 情景引入：财务网段敏感数据的纵深防御（P.126）",scenarioText:"OpenStack 提供“安全组（管到虚拟机网卡）”+“FWaaS（管到路由器子网边界）”双层防线，兼顾内部隔离与边界防御。",keyPoints:[{title:"安全组四大特性（P.127–129）",desc:"作用在实例端口级；有状态过滤；纯白名单机制（只允许添加放行规则，默认拒绝未放行入站，与顺序无关）；支持多对多绑定。"},{title:"Iptables 底层落点（图 8-4 ~ 8-10）",desc:"安全组规则全部编译为计算节点 Filter 表下的 neutron-openvswi-FORWARD / sg-chain 子链。"},{title:"安全组 vs FWaaS v2（图 8-14）",desc:"安全组管网卡端口（纯白名单）；FWaaS v2 管路由器端口（支持 deny 黑名单且严格按规则先后顺序匹配！）。"}],steps:[{id:"mod08_step01_secgroup",stepNo:"STEP 8.1",title:"8.3.1 创建安全组 1to3only、添加精细规则并透视底层 Iptables",bookRef:"对应教材 P.131 & P.148–150（图 8-4 ~ 8-48）",targetHost:"rdo",summary:"新建安全组 1to3only，添加仅放行 10.0.0.10/32 的 ICMP 入站规则，并查看宿主机真实的 Neutron Iptables 安全组链。",commands:`openstack security group show 1to3only >/dev/null 2>&1 || \\
  openstack security group create 1to3only --description "Allow only vm1"
openstack security group rule create --proto icmp --remote-ip 10.0.0.10/32 1to3only 2>/dev/null || true
openstack security group rule list 1to3only -c Direction -c Protocol -c "IP Range"
iptables -n --line-number -L neutron-openvswi-FORWARD | head -n 10`,flags:[{flag:"--remote-ip 10.0.0.10/32",meaning:"/32 精确锁定单台源主机 IP，其余来源全部拦截"},{flag:"neutron-openvswi-FORWARD",meaning:"OVS 驱动下的底层安全组主过滤链"}],expectedOutput:e.mod08_step01_secgroup_iptables,videoClip:"./media/clips/mod08_step01_secgroup_iptables.mp4",stillImage:"./media/stills/mod08_step01_secgroup_iptables.png",beginnerTip:"新建安全组默认自带 2 条“允许全部出站”规则，而入站默认全拒绝。"},{id:"mod08_step02_bind_vm",stepNo:"STEP 8.2",title:"8.3.1 自建本章测试机 mod08_vm 并演练安全组热绑定与解绑",bookRef:"对应教材 P.150–152（图 8-49 ~ 8-52）· 本章独立自洽",targetHost:"rdo",summary:"独立拉起 1 台轻量测试机 mod08_vm（不依赖模块 9！），演练运行中热添加与热移除安全组。",commands:`# 1. 准备本章独立网络、路由与轻量测试机
openstack network show mod08_net >/dev/null 2>&1 || openstack network create mod08_net
openstack subnet show mod08_sub >/dev/null 2>&1 || openstack subnet create mod08_sub --network mod08_net --subnet-range 10.80.0.0/24
ADMIN_SG=$(openstack security group list --project admin -f value -c ID -c Name | awk '$2=="default"{print $1; exit}')
openstack server show mod08_vm >/dev/null 2>&1 || \\
  openstack server create mod08_vm --image cirros-0.5.2-valid --flavor m1.tiny --network mod08_net --security-group "$ADMIN_SG" --wait

# 2. 热绑定 1to3only 并核验生效，再解绑
openstack server add security group mod08_vm 1to3only
openstack server show mod08_vm -c name -c security_groups
openstack server remove security group mod08_vm 1to3only`,flags:[{flag:"server add/remove security group",meaning:"无需重启虚机，实时下发或撤销安全组策略"}],expectedOutput:e.mod08_step02_bind_verify,videoClip:"./media/clips/mod08_step02_bind_verify.mp4",stillImage:"./media/stills/mod08_step02_bind_verify.png",beginnerTip:"必须先从所有实例解绑，才能在章末顺利 delete 该安全组。"},{id:"mod08_step03_fwaas_policy",stepNo:"STEP 8.3",title:"8.3.2 创建 FWaaS v2 防火墙规则（ssh_deny + permit_any）与有序策略",bookRef:"对应教材 P.138 & P.170–171（图 8-105 ~ 8-110）",targetHost:"rdo",summary:"利用本机已激活的 firewall_v2 插件，先建拒绝规则 ssh_deny，再建兜底放行规则 permit_any，并严格用 --insert-after 排好先后顺序！",commands:`openstack firewall group rule create --protocol tcp --source-ip-address 10.0.0.10 --destination-port 22 --action deny --name ssh_deny
openstack firewall group rule create --protocol any --action allow --name permit_any
openstack firewall group policy create --firewall-rule ssh_deny policy1
openstack firewall group policy add rule --insert-after ssh_deny policy1 permit_any
openstack firewall group policy show policy1 -c Name -c "Firewall Rules"`,flags:[{flag:"--action deny",meaning:"FWaaS 独有黑名单拒绝能力（安全组只有白名单）"},{flag:"--insert-after ssh_deny",meaning:"严格把 permit_any 放在 ssh_deny 后面，顺序决定拦截是否生效"}],expectedOutput:"policy1 成功创建且规则顺序为 [ssh_deny, permit_any]。",beginnerTip:"FWaaS 策略末尾隐藏着一条默认 drop all！若不加 permit_any 会误伤同网段正常流量。"},{id:"mod08_step04_fwaas_group",stepNo:"STEP 8.4",title:"8.3.2 创建本章路由器 mod08_rt 并绑定防火墙组 group1 核验 ACTIVE",bookRef:"对应教材 P.172–173（图 8-111 ~ 8-115）· 本章独立自洽",targetHost:"rdo",summary:"创建本章专属路由器 mod08_rt 接入 mod08_sub，将 policy1 封装为防火墙组 group1 绑定到该路由器端口并核验状态。",commands:`openstack router show mod08_rt >/dev/null 2>&1 || openstack router create mod08_rt
openstack router add subnet mod08_rt mod08_sub 2>/dev/null || true
ROUTER_PORT_ID=$(openstack port list --router mod08_rt -f value -c ID | head -n 1)
openstack firewall group create --ingress-firewall-policy policy1 --port "$ROUTER_PORT_ID" --name group1
sleep 3
openstack firewall group show group1 -c Name -c Status -c "Ingress Policy ID" -c Ports`,flags:[{flag:"firewall group create --port",meaning:"FWaaS v2 将防火墙精确绑定到路由器的指定接口端口"}],expectedOutput:e.mod08_step03_fwaas_v2,videoClip:"./media/clips/mod08_step03_fwaas_v2.mp4",stillImage:"./media/stills/mod08_step03_fwaas_v2.png",beginnerTip:"完全不依赖模块 9 的 rt1，单跑模块 8 也能 100% 实机体验 FWaaS v2！"},{id:"mod08_step05_cleanup",stepNo:"STEP 8.5",title:"章末一键清理：按依赖顺序回收防火墙、安全组、路由与测试机",bookRef:"章节独立收尾 · 零残留",targetHost:"rdo",isCleanup:!0,summary:"按严格逆序清理 group1 → policy1 → 规则 → 1to3only → 测试机、路由与网络。",commands:`openstack firewall group set --no-port group1 2>/dev/null || true
openstack firewall group delete group1 2>/dev/null || true
openstack firewall group policy delete policy1 2>/dev/null || true
openstack firewall group rule delete ssh_deny 2>/dev/null || true
openstack firewall group rule delete permit_any 2>/dev/null || true
openstack security group delete 1to3only 2>/dev/null || true
openstack server delete mod08_vm --wait 2>/dev/null || true
openstack router remove subnet mod08_rt mod08_sub 2>/dev/null || true
openstack router delete mod08_rt 2>/dev/null || true
openstack network delete mod08_net 2>/dev/null || true
echo "模块 8 全部测试资源已清理完毕！"`,flags:[{flag:"firewall group set --no-port",meaning:"先解绑路由器端口，再删防火墙组与策略"}],expectedOutput:"模块 8 全部测试资源已清理完毕！",beginnerTip:"清理完毕后即可零干扰进入模块 9 终极综合实战！"}],horizon:{title:"在 Horizon 安全组管理页面对照规则表与实例绑定",bookRef:"对应图 8-53 ~ 图 8-81",url:"http://192.168.200.100/dashboard/project/security_groups/",username:"admin",password:"9a02353d4e2c4c45",menuPath:["项目","网络","安全组"],whatToCheck:["点击安全组右侧「管理规则」，直观核对方向、协议、端口与远端 CIDR；","在「项目 → 计算 → 实例」右侧选「编辑安全组」，可直观查看每台云主机绑定的安全组。"],fallbackHint:"模块 9 的 9.5.6 节将把安全组应用到企业级 Web / FTP / SSH 三大隔离场景！"},summary:"模块 8 完全独立自洽，按小节跑通安全组、底层 Iptables、FWaaS v2 有序策略与章末清理。"}}}const o=[{id:"openstack",title:"OpenStack 云计算平台实践（微课版）",shortTitle:"OpenStack 云计算",subtitle:"全 9 大模块 43 步全代码化实操，已在 192.168.200.100 实机 100% 跑通 EXIT 0，配互动拓扑图解与随堂自测。",authors:"云计算实训教材配套",publisher:"全 9 章实机验证版",category:"cloud",categoryLabel:"云计算平台",accent:"cyan",coverImage:"./media/covers/mod01_overview_cover.jpg",badgeText:"v6.0 · 43 步实机验证",statusType:"verified",chapterCount:9,readyChapters:9,totalUnits:43,tags:["Keystone","Glance","Nova","Neutron","Cinder","Swift","企业实战"]},{id:"winserver2012",title:"Windows Server 2012 网络服务器配置与管理",shortTitle:"Windows Server 2012",subtitle:"严格按「章 → 小节 → 分节」三级拆解，采用「GUI 鼠标保姆向导 + PowerShell 一键代码」双轨教学，配交互式模拟器与动画图解。",authors:"温晓军 · 王小磊 主编",publisher:"人民邮电出版社",isbn:"978-7-115-54614-2",category:"windows",categoryLabel:"Windows 运维",accent:"blue",coverImage:"./media/winserver/winserver2012_book_cover.jpg",badgeText:"第 1–2 章真机实测 EXIT 0",statusType:"verified",chapterCount:14,readyChapters:2,totalUnits:23,tags:["GUI+PowerShell双轨","Server 2012 R2","DHCP/中继","DNS","IIS","AD域"]}],s=[{id:"all",label:"全部书册"},{id:"cloud",label:"云计算平台"},{id:"windows",label:"Windows 运维"}],i={mod01:{title:"模块 1 · OpenStack 概述与基础管理",cheatSheet:["OpenStack 属于典型的 IaaS（基础设施即服务）开源云计算管理平台，采用模块化微服务架构，各核心组件通过 RESTful API 与消息队列（RabbitMQ）解耦通信。","七大核心服务定位：Keystone（认证）、Glance（镜像）、Nova（计算）、Neutron（网络）、Cinder（块存储）、Swift（对象存储）、Horizon（Web 控制台）。","执行任何 OpenStack CLI 命令前，必须先通过 source /root/keystonerc_admin 加载管理员身份环境变量（OS_AUTH_URL、OS_USERNAME、OS_PASSWORD 等）。","平台健康体检三板斧：openstack service list 查服务目录、openstack compute service list 查 Nova 进程 State=up、openstack network agent list 查 Neutron 代理 Alive=:-)。"],questions:[{id:"mod01-q1",question:"在云计算服务模型（IaaS / PaaS / SaaS）中，OpenStack 的核心定位是以下哪一层？",options:["IaaS（基础设施即服务），统一池化并调度计算、网络与存储资源","PaaS（平台即服务），仅提供数据库与应用运行环境托管","SaaS（软件即服务），直接面向终端用户交付办公应用软件","DaaS（桌面即服务），专门用于替代本地操作系统内核"],correctIndex:0,explanation:"OpenStack 是开源的 IaaS 云操作系统，核心职责是将底层服务器、交换机和存储设备抽象为弹性可调度的虚拟机、虚拟网络与存储资源池。"},{id:"mod01-q2",question:"在 RDO 控制节点终端首次运行 openstack CLI 命令前，必须先执行以下哪条命令以导入认证环境变量？",options:["systemctl start openstack-cli","source /root/keystonerc_admin","openstack login --admin","export OPENSTACK_MODE=admin"],correctIndex:1,explanation:"OpenStack CLI 依赖 OS_AUTH_URL、OS_USERNAME、OS_PASSWORD、OS_PROJECT_NAME 等环境变量完成认证，source /root/keystonerc_admin 会将其加载到当前 Shell 会话。"},{id:"mod01-q3",question:"执行 openstack network agent list 巡检 Neutron 代理状态时，Alive 列显示以下哪项表示代理心跳正常？",options:["OK","RUNNING",":-)","ACTIVE"],correctIndex:2,explanation:"Neutron Agent 列表中，Alive 列用笑脸符号 :-) 表示代理心跳存活正常，XXX 表示代理失联；State 列则显示 UP 或 DOWN。"}]},mod02:{title:"模块 2 · 认证服务（Keystone）",cheatSheet:["Keystone 9 大核心概念：Domain（域）、Project（项目/租户）、User（用户）、Group（用户组）、Role（角色）、Token（令牌）、Service（服务）、Endpoint（端点）与 Catalog（服务目录）。","授权模型采用 RBAC（基于角色的访问控制）：通过 openstack role add --user <U> --project <P> <Role> 将“用户 + 项目 + 角色”三元组绑定生效。","Fernet Token 是当前默认令牌格式，基于对称加密封装认证元数据，无需写入数据库持久化，具备体量轻、校验快、易于水平扩展的优势。","每个 OpenStack 服务通常注册 Public（公网/用户）、Internal（内网组件通信）、Admin（管理接口）三类 Endpoint。"],questions:[{id:"mod02-q1",question:"在 Keystone 权限模型中，关于 Project（项目）、User（用户）和 Role（角色）的关系，以下说法正确的是？",options:["用户只要创建成功，默认自动拥有所有项目的 admin 权限","必须通过 Role 将 User（或 Group）与指定 Project 关联，才能赋予其在该项目下的操作权限","一个 User 只能隶属于一个 Project，无法跨项目授权","Role 只能绑定给 Service，不能绑定给普通用户"],correctIndex:1,explanation:"Keystone 采用 RBAC 三元组授权模型，权限由“谁（User/Group）在哪个资源边界（Project/Domain）扮演什么角色（Role）”共同决定。"},{id:"mod02-q2",question:"与早期的 UUID Token 相比，Keystone 默认采用的 Fernet Token 最突出的架构优势是什么？",options:["令牌永久有效，不需要设置过期时间","无需在数据库中持久化存储令牌记录，减轻数据库读写与清理压力","不需要任何密钥即可直接明文校验身份","只能用于 Horizon 网页登录，不支持 CLI 调用"],correctIndex:1,explanation:"Fernet Token 将用户 ID、项目 ID、过期时间等载荷用对称密钥加密后直接携带在 Token 本身中，Keystone 校验时无需查表，彻底消除了海量 Token 表膨胀问题。"},{id:"mod02-q3",question:"以下哪条命令可以手动向 Keystone 申请签发一个新的认证令牌（Token）并查看其过期时间与 ID？",options:["openstack token issue","openstack keystone gen-token","openstack auth create --token","openstack user token-list"],correctIndex:0,explanation:"openstack token issue 会依据当前环境变量中的凭据向 Keystone Identity v3 API 申请并输出包含 id、expires、project_id、user_id 的令牌详情。"}]},mod03:{title:"模块 3 · 镜像服务（Glance）",cheatSheet:["Glance 核心架构由 glance-api（接收 REST 请求）和 glance-registry（早期元数据服务，新版已合并）及后端存储（本地文件 /var/lib/glance/images/、Swift、Ceph 等）组成。","镜像上传两项必选格式参数：--disk-format（常见 qcow2 / raw / vmdk / iso）与 --container-format（无额外封装容器时统一填 bare）。","QCOW2 支持写时复制（Copy-on-Write）与精简置备，空间占用小；RAW 为原始二进制磁盘镜像，I/O 性能接近裸盘但占用空间大。","镜像 6 大生命周期状态：queued（已注册待传）→ saving（上传中）→ active（可用）→ killed（上传失败）/ deleted / pending_delete；可见性支持 public、private、shared、community。"],questions:[{id:"mod03-q1",question:"在 OpenStack 中使用本地 qcow2 镜像文件创建供全平台租户共享的镜像时，正确的磁盘格式与容器格式组合是？",options:["--disk-format bare --container-format qcow2","--disk-format qcow2 --container-format bare","--disk-format raw --container-format ovf","--disk-format iso --container-format tar"],correctIndex:1,explanation:"qcow2 是虚拟磁盘格式（--disk-format），而裸镜像文件未打包 OVF/OVA 等元数据外层容器，因此容器格式（--container-format）应指定为 bare。"},{id:"mod03-q2",question:"Glance 镜像状态机中，镜像元数据已写入数据库但镜像文件数据尚未开始上传时，处于以下哪种状态？",options:["active","saving","queued","killed"],correctIndex:2,explanation:"queued 表示 Glance 已为镜像预留 ID 并登记元数据，等待镜像二进制数据上传；上传进行中为 saving，上传完成校验通过后进入 active。"},{id:"mod03-q3",question:"若管理员希望将已上传的公共镜像 test 收回，仅允许当前项目内部使用，应执行以下哪条命令？",options:["openstack image set test --private","openstack image hide test --all","openstack image chmod test 600","openstack image lock test --project"],correctIndex:0,explanation:"openstack image set <镜像名> --private 可将镜像可见性（visibility）从 public 修改为 private，仅归属项目可见。"}]},mod04:{title:"模块 4 · 计算服务（Nova）",cheatSheet:["Nova 核心组件协作：nova-api（入口）→ nova-scheduler（Filter 过滤 + Weighting 权重选宿主机）→ nova-conductor（数据库代操作与解耦）→ nova-compute（调用 libvirt/KVM 创建实例）。","Flavor（云主机类型）定义了虚拟机的硬件规格模板，核心维度包括 VCPUs、RAM（MB）和根磁盘 Disk（GB）。","关键高频考点 — Pause vs Suspend：Pause（暂停）将实例状态保留在宿主机内存中，恢复极快但仍占内存；Suspend（挂起）将内存状态持久化写入磁盘，释放内存资源。","创建云主机必备四要素：镜像（--image）、规格（--flavor）、网络（--network）与实例名称；附加 --wait 参数可阻塞等待直至 ACTIVE。"],questions:[{id:"mod04-q1",question:"在 Nova 创建云主机的调度过程中，nova-scheduler 选择目标计算节点所遵循的两阶段算法是？",options:["先随机轮询（Round-Robin），再人工审批","先过滤（Filtering）剔除不满足条件的节点，再加权（Weighting）选出最优节点","先按主机名字典序排序，再选择 CPU 频率最低的节点","直接将全部虚拟机固定调度到控制节点运行"],correctIndex:1,explanation:"nova-scheduler 首先依据 RAM、CPU、磁盘、可用域等过滤器筛出合格节点集合，再通过权重函数计算得分，挑选得分最高的计算节点。"},{id:"mod04-q2",question:"关于 OpenStack 虚拟机 Pause（暂停）与 Suspend（挂起）两种状态的区别，以下描述准确的是？",options:["两者完全等价，仅命令名称不同","Pause 将运行状态保存在内存中（电源状态 Paused）；Suspend 将内存镜像保存到磁盘（电源状态 Shutdown）","Pause 会彻底删除虚拟磁盘数据，Suspend 会保留虚拟磁盘数据","Suspend 只能由管理员执行，Pause 只能由普通用户执行"],correctIndex:1,explanation:"Pause 通过 Hypervisor 冻结 vCPU，内存页仍驻留 RAM；Suspend 类似物理机休眠，将内存状态转储至磁盘后关闭虚拟电源，可释放宿主机内存。"},{id:"mod04-q3",question:"在 Nova 架构中，引入 nova-conductor 组件的最主要目的是什么？",options:["替代 KVM 直接运行虚拟机指令","作为 nova-compute 与数据库之间的中间代理，避免计算节点直连数据库并协调长耗时任务","负责为虚拟机分配浮动 IP 与安全组规则","专门用于存储 Glance 镜像文件"],correctIndex:1,explanation:"出于安全与升级兼容性考虑，计算节点上的 nova-compute 不应直接访问中心数据库，所有数据库读写与迁移编排均通过 RPC 交由 nova-conductor 代理完成。"}]},mod05:{title:"模块 5 · 网络服务（Neutron）",cheatSheet:["Neutron 核心采用 ML2（Modular Layer 2）插件框架，通过 Type Driver（支持 VXLAN/VLAN/Flat/GRE）与 Mechanism Driver（如 Open vSwitch、Linux Bridge）实现二层网络解耦。","Open vSwitch 三大核心网桥：br-int（集成网桥，连接本机所有虚拟机端口）、br-tun（隧道网桥，封装/解封装 VXLAN/GRE 跨节点流量）、br-ex（外部网桥，连接物理外网）。","三大核心代理：DHCP Agent（dnsmasq 自动下发私有 IP）、L3 Agent（基于 Linux Network Namespace 实现虚拟路由与 NAT/浮动 IP）、Metadata Agent（下发云主机初始化元数据）。","删除租户网络前，必须先从路由器解绑子网接口（router remove subnet）并清理占用端口，否则会因端口仍被引用而报错。"],questions:[{id:"mod05-q1",question:"在 Neutron + Open vSwitch 节点上运行 ovs-vsctl list-br 时，以下哪个网桥专门负责连接外部物理网络与浮动 IP 出口？",options:["br-int","br-tun","br-ex","virbr0"],correctIndex:2,explanation:"br-ex（External Bridge）绑定物理外网网卡，负责承载外部网络流量与浮动 IP 的南北向出入；br-int 负责本地集成交换，br-tun 负责 VXLAN/GRE 隧道封装。"},{id:"mod05-q2",question:"Neutron 中为不同租户的同名私有网段（如都使用 10.0.0.0/24）实现路由隔离的核心 Linux 内核技术是？",options:["Linux Network Namespace（网络命名空间）","LVM 逻辑卷管理器","SELinux 强制访问控制","Swap 虚拟交换分区"],correctIndex:0,explanation:"Neutron L3 Agent 和 DHCP Agent 为每个虚拟路由器（qrouter-*）与子网（qdhcp-*）创建独立的 Network Namespace，拥有各自隔离的网卡、路由表与 iptables 规则，从而允许租户 IP 重叠。"},{id:"mod05-q3",question:"在 Neutron ML2 插件体系中，VXLAN 隧道隔离机制属于以下哪一类驱动？",options:["Mechanism Driver（机制驱动）","Type Driver（类型驱动）","Storage Driver（存储驱动）","Scheduler Driver（调度驱动）"],correctIndex:1,explanation:"ML2 将二层网络拆分为 Type Driver（定义网络类型，如 local/flat/vlan/vxlan/gre）与 Mechanism Driver（定义具体落地的虚拟交换机实现，如 openvswitch/linuxbridge）。"}]},mod06:{title:"模块 6 · 块存储服务（Cinder）",cheatSheet:["Cinder 为云主机提供持久化块级存储（类似可热插拔的独立硬盘），虚拟机删除后数据仍保留在云硬盘中；典型默认后端为 LVM + iSCSI（targetcli）。","核心组件：cinder-api（API 入口）、cinder-scheduler（调度后端存储池）、cinder-volume（驱动存储后端执行建卷/挂载/快照）、cinder-backup（将卷备份至 Swift 等对象存储）。","卷状态机高频考点：新建完成后为 available；挂载给实例（server add volume）后变为 in-use；默认离线扩容（volume set --size）要求卷处于 available 状态。","快照（Snapshot）依赖规则：基于云硬盘创建的快照与其源卷存在父子依赖，必须先删除快照（volume snapshot delete），才能删除源云硬盘（volume delete）。"],questions:[{id:"mod06-q1",question:"Cinder 块存储卷与 Nova 实例默认临时根磁盘（Ephemeral Disk）最本质的区别在于？",options:["Cinder 卷只能存储文本文件，不能格式化文件系统","Cinder 卷具备独立生命周期，云主机删除后数据依然持久化保存并可重新挂载给其他主机","Cinder 卷不支持扩容与快照功能","Cinder 卷必须与虚拟机运行在同一台物理计算节点上"],correctIndex:1,explanation:"Cinder 提供持久化块设备，通过 iSCSI/FC/Ceph 等协议网络挂载至计算节点，与虚拟机解耦，实例销毁后卷内数据不会丢失。"},{id:"mod06-q2",question:"对云硬盘 volume1 创建快照 snap1 后，若直接执行 openstack volume delete volume1 清理实验环境，会发生什么？",options:["系统自动连同 snap1 一起静默删除","命令报错失败，必须先删除依赖它的快照 snap1，再删除源卷 volume1","volume1 会自动转换为 Glance 镜像","snap1 会自动转移到 Swift 容器中"],correctIndex:1,explanation:"LVM/Cinder 快照采用写时复制依赖源卷数据块，存在关联快照时 Cinder 会拒绝直接删除源卷，需按“先删快照、再删卷”的顺序清理。"},{id:"mod06-q3",question:"成功执行 openstack server add volume vHost1 volume1 将 2GB 云硬盘热挂载至云主机后，volume1 的状态会从 available 变更为？",options:["active","in-use","mounted","attached"],correctIndex:1,explanation:"在 Cinder 卷状态机中，未挂载且就绪的卷状态为 available，成功挂载至计算实例后状态变为 in-use，分离后恢复为 available。"}]},mod07:{title:"模块 7 · 对象存储服务（Swift）",cheatSheet:["Swift 采用 Account（账户）→ Container（容器）→ Object（对象）三层扁平命名空间，通过 RESTful HTTP(S) 接口存取非结构化数据，天然适合高并发海量文件。","核心分布式原理：一致性哈希环（Ring）将对象路径 MD5 映射到 Partition（分区）并均匀分散至不同 Region/Zone/Server/Disk 故障域。","Quorum 仲裁机制（默认 N=3 副本，W=2 写成功，R=2 读一致）：满足 W + R > N，既能容忍单副本故障，又保证读写交集覆盖最新版本。","Swift 本身没有真实目录树，形如 test/object1.txt 的对象名属于“伪目录（Pseudo-folder）”，本质上仍是容器下带斜杠前缀的扁平对象键名。"],questions:[{id:"mod07-q1",question:"Swift 存储架构的三级扁平逻辑层次结构从上到下依次是？",options:["Domain → Project → Volume","Account → Container → Object","Bucket → Folder → Block","Region → Pool → Image"],correctIndex:1,explanation:"Swift 使用 Account（对应 OpenStack 项目/租户）、Container（容器，不可嵌套真实目录）和 Object（对象数据与元数据）三级扁平结构。"},{id:"mod07-q2",question:"在 Swift 默认的 3 副本（N=3）Quorum 仲裁策略中，单次写操作至少需要多少个副本写入成功（W）才会向客户端返回成功？",options:["1 个","2 个（满足过半数 W = N/2 + 1）","必须全部 3 个同时成功","0 个，完全异步返回"],correctIndex:1,explanation:"Swift 默认采用 N=3、W=2、R=2 的 Quorum 策略：只要 2 个副本落盘即确认写入成功，剩余副本由后台 replicator 异步补齐，兼顾可用性与一致性。"},{id:"mod07-q3",question:'执行 openstack object create container2 --name test/object1.txt /tmp/object.txt 后，关于对象名中的 "test/" 以下理解正确的是？',options:["Swift 在底层磁盘上强制创建了独立的 Linux 子目录 test 用来挂载容器","它是 Swift 的伪目录前缀，本质上只是对象键名字符串的一部分","该命令会报错，因为 Swift 对象名禁止包含斜杠 /","它表示将对象自动加密并归档到冷存储层"],correctIndex:1,explanation:"Swift 采用扁平键值命名空间，并不存在真正的嵌套文件夹；斜杠 / 仅作为逻辑前缀（伪目录），方便按前缀检索与界面分组展示。"}]},mod08:{title:"模块 8 · 安全服务（安全组 & FWaaS）",cheatSheet:["安全组（Security Group）作用在云主机虚拟网卡端口（tap 接口），底层由计算节点 Linux iptables（neutron-openvswi-FORWARD 链）实现，属于“白名单机制”：仅支持 allow 规则，未命中入站流量默认拒绝。","FWaaS v2（防火墙即服务）作用在虚拟路由器端口（南北向/东西向三层边界），同时支持 allow 与 deny 规则，按策略中规则顺序“首次匹配即生效（First Match Wins）”。","Linux iptables 四表五链：raw / mangle / nat / filter 四表；PREROUTING / INPUT / FORWARD / OUTPUT / POSTROUTING 五链，安全组核心工作在 filter 表的 FORWARD 链。","安全组多组叠加取“并集”：若实例同时绑定 default 与 1to3only，只要任一安全组放行即可通过，因此验证严格隔离时需留意移除宽泛规则或 default 组。"],questions:[{id:"mod08-q1",question:"关于 OpenStack 安全组（Security Group）与 FWaaS v2 的核心差异，以下说法正确的是？",options:["安全组作用在虚拟机端口且仅支持白名单放行（allow）；FWaaS v2 作用在路由器端口且同时支持 allow 与 deny 规则","安全组支持 deny 拒绝规则，而 FWaaS v2 仅支持 allow 放行规则","两者都只作用于外部物理交换机，与虚拟机和路由器无关","安全组规则按严格顺序匹配，FWaaS 规则与顺序完全无关"],correctIndex:0,explanation:"安全组是端口级白名单防火墙（默认拒绝所有未匹配入站，仅能添加允许规则）；FWaaS v2 是路由边界级防火墙，支持显式 allow/deny 且强依赖规则先后顺序。"},{id:"mod08-q2",question:'在配置 FWaaS v2 防火墙策略 policy1 时，若先添加 "permit_any (allow)" 再在其后添加 "ssh_deny (deny TCP 22)"，实际效果会是？',options:["TCP 22 端口依然会被精确拦截","TCP 22 流量先命中排在前面的 permit_any 被放行，导致后面的 ssh_deny 失效","整个路由器所有网络流量被彻底阻断","OpenStack 会自动把 deny 规则重排到最前面"],correctIndex:1,explanation:"FWaaS 策略遵循自上而下的首次匹配原则（First Match Wins），因此精细的拒绝规则（如 ssh_deny）必须插入在兜底放行规则（permit_any）之前。"},{id:"mod08-q3",question:"若云主机 vHost1 同时绑定了 1to3only（仅放行 10.0.0.10 ICMP）和 default（放行同组全部流量）两个安全组，最终生效的策略逻辑是？",options:["取交集，仅满足两个安全组共同条件的流量才放行","取并集，只要命中任意一个安全组的放行规则即允许通过","后绑定的安全组会直接覆盖并删除先绑定的安全组","两者的规则互相冲突，导致网卡自动关闭"],correctIndex:1,explanation:"OpenStack 安全组只包含允许规则，实例绑定多个安全组时其规则集合取并集（Union），任一条规则匹配成功即放行。"}]},mod09:{title:"模块 9 · 综合实战：企业云服务部署",cheatSheet:["企业云全网拓扑：1 台核心路由器 rt1 互联 5 个网络（outside 192.168.1.0/24、inside10、inside20、inside50、inside60）与 6 台云主机（vHost1/vHost2/vServerFTP_Mail/vServerWeb1/vServerWeb2/vServerLB）。","外部 CentOS 7.4 用户机（192.168.200.210）必须添加去往浮动 IP 网段的静态路由 ip route add 192.168.1.0/24 via 192.168.200.100，才能直连云内业务浮动 IP。","Nginx 负载均衡（vServerLB）通过 upstream 模块将 80 端口请求默认以轮询（Round-Robin）算法分发至后端 Apache 节点 vServerWeb1（60.0.0.9）与 vServerWeb2（60.0.0.6）。","三大精准企业安全组矩阵：OnlyUserToWeb（仅外部 User 访问 Web 80）、OnlyvHost2ToWebLB（仅部门 B vHost2 SSH 22 运维 Web/LB）、OnlyvHost1ToFTP（仅部门 A vHost1 访问 FTP 21 及被动端口）。"],questions:[{id:"mod09-q1",question:"在本书模块 9 的双虚拟机架构中，外部用户机 CentOS 7.4（192.168.200.210）为何需要添加静态路由 192.168.1.0/24 via 192.168.200.100？",options:["用于替换 CentOS 7.4 的 DNS 服务器地址","将发往 OpenStack 浮动 IP 网段（192.168.1.0/24）的数据包指向 RDO 宿主机，经由 br-ex 进入云内路由器 rt1","用于关闭 RDO 宿主机上的防火墙服务","用于让 CentOS 7.4 直接加入 OpenStack 的 VXLAN 隧道"],correctIndex:1,explanation:"外部用户机位于 192.168.200.0/24 网段，默认路由无法知晓云内外部网段 192.168.1.0/24 的下一跳，配置指向 RDO 宿主机（192.168.200.100）的静态路由后即可打通南北向业务访问。"},{id:"mod09-q2",question:"在 vServerLB 上配置 Nginx upstream myweb { server 60.0.0.9; server 60.0.0.6; } 且未指定权重或哈希算法时，连续执行 4 次 curl 请求后端响应呈现什么规律？",options:["全部 4 次固定由 Web1 处理，Web2 仅在宕机时接管","按默认轮询（Round-Robin）算法在 Web1 与 Web2 之间交替响应","Nginx 会返回 502 Bad Gateway 错误","请求会同时复制并合并返回两台服务器的 HTML 内容"],correctIndex:1,explanation:"Nginx upstream 默认采用轮询（Round-Robin）负载均衡策略，依次将请求均匀分发至后端各台 Web 服务器（Web1 → Web2 → Web1 → Web2）。"},{id:"mod09-q3",question:"完成 9.5.6 三大精准企业安全组绑定后，从部门 A 的 vHost1（10.0.0.10）访问各业务端口，以下哪组测试结果符合安全隔离预期？",options:["访问 FTP（50.0.0.24:21）成功；访问 WebLB（60.0.0.4:80 与 22）均被拦截","访问 WebLB（60.0.0.4:22）成功；访问 FTP（50.0.0.24:21）被拦截","访问 FTP、Web 80、SSH 22 全部放行","vHost1 被完全断网，无法访问任何内部服务"],correctIndex:0,explanation:"OnlyvHost1ToFTP 仅放行部门 A（vHost1）访问 FTP 服务器；而 Web/LB 上绑定的 OnlyUserToWeb 与 OnlyvHost2ToWebLB 分别仅放行外部 User（80）与部门 B vHost2（22），因此 vHost1 访问 WebLB 80/22 均被精准拦截。"}]}};export{t as B,i as C,n as H,e as L,o as a,s as b,a as g};
