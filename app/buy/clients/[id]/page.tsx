import Comment from '@/app/components/custom/Comment';
import CallItem from '@/app/components/custom/CallItem';
import Text from '@/app/components/custom/Text';
import Document from '@/app/components/custom/Document';
import Email from '@/app/components/custom/Email';
import Divider from '@/app/components/custom/Divider';
import Appointment from '@/app/components/custom/Appointment';
import Property from '@/app/components/custom/Property';

const clientsData: {[key: string]: any} = {
  "1": { name: "Sarah Johnson" },
  "2": { name: "Michael Chen" },
  "3": { name: "Emily Rodriguez" },
  "4": { name: "David Kim" },
  "5": { name: "Jessica Brown" },
  "6": { name: "Robert Taylor" },
  "7": { name: "Maria Garcia" },
  "8": { name: "James Wilson" },
};

export default function BuyerOverview({ params }: { params: { id: string } }) {
  const client = clientsData[params.id] || { name: "Client" };
  
  return (
    <>
      <div id="details-container" className="flex flex-row gap-[48px] w-full max-w-[1200px] mx-auto mt-[50px]">
        {/* First container - takes remaining width */}
        <div className="flex-1">
          {/* First Section - Activity */}
          <div>
            <div className="text-white font-bold mb-[45px] !text-[24px]">
              Activity
            </div>
            <Comment />
            <Divider />
            <CallItem />
            <Divider />
            <Text />
            <Divider />
            <Document />
            <Divider />
            <Appointment />
            <Divider />
            <Email />
            <Divider />
            <Property />
          </div>

          {/* Second Section - Timeline */}
          <div className="mt-[24px]">
            <div className="text-white font-bold mb-[11px] text-[24px]">
              Timeline
            </div>
            <div className="bg-[rgb(10,10,10)] border border-[rgb(41,41,41)] rounded-[6px]">
              {/* Progress Bar Wrapper */}
              <div className="w-full min-h-[200px] mb-[16px] flex items-center justify-center pl-[16px] pr-[16px]">
                {/* Progress Bar */}
                <div className="w-full h-[6px] rounded-[9999px] bg-[rgb(31,31,31)] relative">
                  <div 
                    className="absolute top-0 bottom-0 left-0 h-[6px] rounded-[9999px] bg-[oklch(0.717_0.1648_250.794)] w-[60%]"
                  />
                  <div className="w-[12px] h-[12px] rounded-[9999px] absolute top-[50%] transform -translate-y-[50%] z-10 bg-[oklch(0.717_0.1648_250.794)] left-[calc(20%-6px)]"></div>
                  <div className="w-[12px] h-[12px] rounded-[9999px] absolute top-[50%] transform -translate-y-[50%] z-10 bg-[oklch(0.717_0.1648_250.794)] left-[calc(40%-6px)]"></div>
                  <div className="w-[12px] h-[12px] rounded-[9999px] absolute top-[50%] transform -translate-y-[50%] z-10 bg-[oklch(0.717_0.1648_250.794)] left-[calc(60%-6px)]"></div>
                  <div className="w-[12px] h-[12px] rounded-[9999px] absolute top-[50%] transform -translate-y-[50%] z-10 bg-[rgb(31,31,31)] left-[calc(80%-6px)]"></div>
                </div>
              </div>
              
              {/* Completed and Incomplete sections */}
              <div className="flex flex-row border-t border-[rgb(41,41,41)]">
                <div className="pl-[16px] pr-[16px] pt-[16px] pb-[16px] flex-1 min-h-[200px]">
                  <div className="text-white font-bold text-[24px]">
                    Completed
                  </div>
                </div>
                
                {/* Divider */}
                <div className="w-[1px] bg-[rgb(41,41,41)] self-stretch"></div>
                
                <div className="pl-[16px] pr-[16px] pt-[16px] pb-[16px] flex-1 min-h-[200px]">
                  <div className="text-white font-bold text-[24px]">
                    Incomplete
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Second container - fixed width */}
        <div className="w-[296px] text-[12px]">
          {/* Details */}
          <div className="text-white font-bold mb-[16px] !text-[24px]">
            Details
          </div>
          
          {/* Overview */}
          <div>
            <div className="text-[#9198A1] mb-[8px]">Overview</div>
            <div className="bg-[rgb(10,10,10)] border border-[rgb(41,41,41)] rounded-[6px] p-[10px]">
              {/* Name */}
              <div className="flex flex-row justify-between">
                <div className="text-[#9198A1]">Name</div>
                <div className="text-[#ededed]">{client.name}</div>
              </div>
              
              {/* Divider */}
              <div className="mt-[10px] mb-[10px] h-[1px] rounded-full bg-[rgb(41,41,41)]"></div>
              
              {/* Phone Number */}
              <div className="flex flex-row justify-between">
                <div className="text-[#9198A1]">Phone Number</div>
                <div className="text-[#ededed]">(555) 123-4567</div>
              </div>
              
              {/* Divider */}
              <div className="mt-[10px] mb-[10px] h-[1px] rounded-full bg-[rgb(41,41,41)]"></div>
              
              {/* Email */}
              <div className="flex flex-row justify-between">
                <div className="text-[#9198A1]">Email</div>
                <div className="text-[#ededed]">client@email.com</div>
              </div>
            </div>
          </div>
          
          {/* Divider */}
          <div className="mt-[16px] mb-[16px] h-[1px] rounded-[999px] bg-[rgb(41,41,41)]"></div>
          
          {/* Budget */}
          <div>
            <div className="text-[#9198A1] mb-[8px]">Budget</div>
            <div className="text-[#ededed]">$450,000</div>
          </div>
          
          {/* Divider */}
          <div className="mt-[16px] mb-[16px] h-[1px] rounded-[999px] bg-[rgb(41,41,41)]"></div>
          
          {/* Properties */}
          <div>
            <div className="text-[#9198A1] mb-[8px]">Properties</div>
            <div className="flex flex-col gap-[8px]">
              {/* Property Card 1 */}
              <div className="bg-[rgb(10,10,10)] border border-[rgb(41,41,41)] rounded-[6px] p-[10px]">
                <div className="text-[#ededed] text-[12px] font-semibold">123 Main Street</div>
                <div className="text-[#9198A1] text-[11px] mt-[4px]">3 bed • 2 bath • $425,000</div>
              </div>
              {/* Property Card 2 */}
              <div className="bg-[rgb(10,10,10)] border border-[rgb(41,41,41)] rounded-[6px] p-[10px]">
                <div className="text-[#ededed] text-[12px] font-semibold">456 Oak Avenue</div>
                <div className="text-[#9198A1] text-[11px] mt-[4px]">4 bed • 3 bath • $575,000</div>
              </div>
              {/* Property Card 3 */}
              <div className="bg-[rgb(10,10,10)] border border-[rgb(41,41,41)] rounded-[6px] p-[10px]">
                <div className="text-[#ededed] text-[12px] font-semibold">789 Pine Road</div>
                <div className="text-[#9198A1] text-[11px] mt-[4px]">2 bed • 1 bath • $350,000</div>
              </div>
            </div>
          </div>
          
          {/* Labels */}
          {/* <div>
            <div className="text-[#9198A1] mb-[8px]">Labels</div>
            <div className="text-[#ededed]">None yet</div>
          </div> */}
          
          {/* Divider */}
          {/* <div className="mt-[16px] mb-[16px] h-[1px] rounded-[999px] bg-[rgb(41,41,41)]"></div> */}
          
          {/* Divider */}
          <div className="mt-[16px] mb-[16px] h-[1px] rounded-[999px] bg-[rgb(41,41,41)]"></div>
          
          {/* Documents */}
          <div>
            <div className="text-[#9198A1] mb-[8px]">Documents</div>
            <div className="flex flex-col gap-[8px]">
              {/* Document Card 1 */}
              <div className="bg-[rgb(10,10,10)] border border-[rgb(41,41,41)] rounded-[6px] p-[10px] flex items-center gap-[10px]">
                <div className="w-[32px] h-[32px] flex items-center justify-center flex-shrink-0">
                  <svg version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16.7871 20.9473" width="20" height="24">
                    <g>
                      <rect height="20.9473" opacity="0" width="16.7871" x="0" y="0"/>
                      <path d="M3.02734 20.9375L13.3984 20.9375C15.4199 20.9375 16.4258 19.9121 16.4258 17.8809L16.4258 9.01367C16.4258 7.75391 16.2793 7.20703 15.498 6.40625L10.1172 0.927734C9.375 0.166016 8.75977 0 7.66602 0L3.02734 0C1.01562 0 0 1.03516 0 3.06641L0 17.8809C0 19.9219 1.00586 20.9375 3.02734 20.9375ZM3.0957 19.3652C2.08984 19.3652 1.57227 18.8281 1.57227 17.8516L1.57227 3.0957C1.57227 2.12891 2.08984 1.57227 3.10547 1.57227L7.45117 1.57227L7.45117 7.24609C7.45117 8.47656 8.06641 9.08203 9.28711 9.08203L14.8535 9.08203L14.8535 17.8516C14.8535 18.8281 14.3359 19.3652 13.3203 19.3652ZM9.46289 7.60742C9.07227 7.60742 8.92578 7.45117 8.92578 7.06055L8.92578 1.875L14.5508 7.60742Z" fill="white" fillOpacity="0.85"/>
                      <path d="M11.8066 11.7773L4.39453 11.7773C4.04297 11.7773 3.7793 12.041 3.7793 12.373C3.7793 12.7148 4.04297 12.9785 4.39453 12.9785L11.8066 12.9785C12.1484 12.9785 12.4023 12.7148 12.4023 12.373C12.4023 12.041 12.1484 11.7773 11.8066 11.7773ZM11.8066 15.1855L4.39453 15.1855C4.04297 15.1855 3.7793 15.459 3.7793 15.8008C3.7793 16.1328 4.04297 16.3867 4.39453 16.3867L11.8066 16.3867C12.1484 16.3867 12.4023 16.1328 12.4023 15.8008C12.4023 15.459 12.1484 15.1855 11.8066 15.1855Z" fill="white" fillOpacity="0.85"/>
                    </g>
                  </svg>
                </div>
                <div className="text-[#ededed] text-[12px]">Purchase Agreement.pdf</div>
              </div>
              {/* Document Card 2 */}
              <div className="bg-[rgb(10,10,10)] border border-[rgb(41,41,41)] rounded-[6px] p-[10px] flex items-center gap-[10px]">
                <div className="w-[32px] h-[32px] flex items-center justify-center flex-shrink-0">
                  <svg version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16.7871 20.9473" width="20" height="24">
                    <g>
                      <rect height="20.9473" opacity="0" width="16.7871" x="0" y="0"/>
                      <path d="M3.02734 20.9375L13.3984 20.9375C15.4199 20.9375 16.4258 19.9121 16.4258 17.8809L16.4258 9.01367C16.4258 7.75391 16.2793 7.20703 15.498 6.40625L10.1172 0.927734C9.375 0.166016 8.75977 0 7.66602 0L3.02734 0C1.01562 0 0 1.03516 0 3.06641L0 17.8809C0 19.9219 1.00586 20.9375 3.02734 20.9375ZM3.0957 19.3652C2.08984 19.3652 1.57227 18.8281 1.57227 17.8516L1.57227 3.0957C1.57227 2.12891 2.08984 1.57227 3.10547 1.57227L7.45117 1.57227L7.45117 7.24609C7.45117 8.47656 8.06641 9.08203 9.28711 9.08203L14.8535 9.08203L14.8535 17.8516C14.8535 18.8281 14.3359 19.3652 13.3203 19.3652ZM9.46289 7.60742C9.07227 7.60742 8.92578 7.45117 8.92578 7.06055L8.92578 1.875L14.5508 7.60742Z" fill="white" fillOpacity="0.85"/>
                      <path d="M11.8066 11.7773L4.39453 11.7773C4.04297 11.7773 3.7793 12.041 3.7793 12.373C3.7793 12.7148 4.04297 12.9785 4.39453 12.9785L11.8066 12.9785C12.1484 12.9785 12.4023 12.7148 12.4023 12.373C12.4023 12.041 12.1484 11.7773 11.8066 11.7773ZM11.8066 15.1855L4.39453 15.1855C4.04297 15.1855 3.7793 15.459 3.7793 15.8008C3.7793 16.1328 4.04297 16.3867 4.39453 16.3867L11.8066 16.3867C12.1484 16.3867 12.4023 16.1328 12.4023 15.8008C12.4023 15.459 12.1484 15.1855 11.8066 15.1855Z" fill="white" fillOpacity="0.85"/>
                    </g>
                  </svg>
                </div>
                <div className="text-[#ededed] text-[12px]">Inspection Report.pdf</div>
              </div>
              {/* Document Card 3 */}
              <div className="bg-[rgb(10,10,10)] border border-[rgb(41,41,41)] rounded-[6px] p-[10px] flex items-center gap-[10px]">
                <div className="w-[32px] h-[32px] flex items-center justify-center flex-shrink-0">
                  <svg version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16.7871 20.9473" width="20" height="24">
                    <g>
                      <rect height="20.9473" opacity="0" width="16.7871" x="0" y="0"/>
                      <path d="M3.02734 20.9375L13.3984 20.9375C15.4199 20.9375 16.4258 19.9121 16.4258 17.8809L16.4258 9.01367C16.4258 7.75391 16.2793 7.20703 15.498 6.40625L10.1172 0.927734C9.375 0.166016 8.75977 0 7.66602 0L3.02734 0C1.01562 0 0 1.03516 0 3.06641L0 17.8809C0 19.9219 1.00586 20.9375 3.02734 20.9375ZM3.0957 19.3652C2.08984 19.3652 1.57227 18.8281 1.57227 17.8516L1.57227 3.0957C1.57227 2.12891 2.08984 1.57227 3.10547 1.57227L7.45117 1.57227L7.45117 7.24609C7.45117 8.47656 8.06641 9.08203 9.28711 9.08203L14.8535 9.08203L14.8535 17.8516C14.8535 18.8281 14.3359 19.3652 13.3203 19.3652ZM9.46289 7.60742C9.07227 7.60742 8.92578 7.45117 8.92578 7.06055L8.92578 1.875L14.5508 7.60742Z" fill="white" fillOpacity="0.85"/>
                      <path d="M11.8066 11.7773L4.39453 11.7773C4.04297 11.7773 3.7793 12.041 3.7793 12.373C3.7793 12.7148 4.04297 12.9785 4.39453 12.9785L11.8066 12.9785C12.1484 12.9785 12.4023 12.7148 12.4023 12.373C12.4023 12.041 12.1484 11.7773 11.8066 11.7773ZM11.8066 15.1855L4.39453 15.1855C4.04297 15.1855 3.7793 15.459 3.7793 15.8008C3.7793 16.1328 4.04297 16.3867 4.39453 16.3867L11.8066 16.3867C12.1484 16.3867 12.4023 16.1328 12.4023 15.8008C12.4023 15.459 12.1484 15.1855 11.8066 15.1855Z" fill="white" fillOpacity="0.85"/>
                    </g>
                  </svg>
                </div>
                <div className="text-[#ededed] text-[12px]">Title Deed.pdf</div>
              </div>
            </div>
          </div>
          
          {/* Divider */}
          <div className="mt-[16px] mb-[16px] h-[1px] rounded-[999px] bg-[rgb(41,41,41)]"></div>
          
          {/* Events */}
          <div>
            <div className="text-[#9198A1] mb-[8px]">Events</div>
            <div className="text-[#ededed]">Successfully merging this pull request may close these issues</div>
          </div>
          
          {/* Divider */}
          <div className="mt-[16px] mb-[16px] h-[1px] rounded-[999px] bg-[rgb(41,41,41)]"></div>
          
          {/* Appointments */}
          <div>
            <div className="text-[#9198A1] mb-[8px]">Appointments</div>
            <div className="text-[#ededed]">None</div>
          </div>
          
          {/* Divider */}
          <div className="mt-[16px] mb-[16px] h-[1px] rounded-[999px] bg-[rgb(41,41,41)]"></div>
          
          {/* Notifications */}
          <div>
            <div className="text-[#9198A1] mb-[8px]">Notifications</div>
            <div className="text-[#ededed]">Nothing</div>
          </div>
          
          {/* Divider */}
          <div className="mt-[16px] mb-[16px] h-[1px] rounded-[999px] bg-[rgb(41,41,41)]"></div>
          
          {/* Timeline */}
          <div>
            <div className="text-[#9198A1] mb-[8px]">Timeline</div>
            {/* Progress Bar */}
            <div className="w-full h-[6px] rounded-[9999px] bg-[rgb(31,31,31)] relative mt-[8px]">
              <div 
                className="absolute top-0 bottom-0 left-0 h-[6px] rounded-[9999px] bg-[oklch(0.717_0.1648_250.794)] w-[60%]"
              />
              <div className="w-[12px] h-[12px] rounded-[9999px] absolute top-[50%] transform -translate-y-[50%] z-10 bg-[oklch(0.717_0.1648_250.794)] left-[calc(20%-6px)]"></div>
              <div className="w-[12px] h-[12px] rounded-[9999px] absolute top-[50%] transform -translate-y-[50%] z-10 bg-[oklch(0.717_0.1648_250.794)] left-[calc(40%-6px)]"></div>
              <div className="w-[12px] h-[12px] rounded-[9999px] absolute top-[50%] transform -translate-y-[50%] z-10 bg-[oklch(0.717_0.1648_250.794)] left-[calc(60%-6px)]"></div>
              <div className="w-[12px] h-[12px] rounded-[9999px] absolute top-[50%] transform -translate-y-[50%] z-10 bg-[rgb(31,31,31)] left-[calc(80%-6px)]"></div>
            </div>
          </div>
          
          {/* Divider */}
          <div className="mt-[16px] mb-[16px] h-[1px] rounded-[999px] bg-[rgb(41,41,41)]"></div>
          
          {/* Participants */}
          <div>
            <div className="text-[#9198A1] mb-[8px]">Participants</div>
            <div className="flex gap-[8px]">
              <div className="w-[26px] h-[26px] rounded-[99999px] bg-[rgb(10,10,10)] border border-[rgb(41,41,41)]"></div>
              <div className="w-[26px] h-[26px] rounded-[99999px] bg-[rgb(10,10,10)] border border-[rgb(41,41,41)]"></div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}